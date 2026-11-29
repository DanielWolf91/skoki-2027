import base64
import json
import struct
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
SCRIPTS = HERE.parent / "scripts"
sys.path.insert(0, str(SCRIPTS))
from gltf_io import Gltf
from validate_model import CRITERIA


def fixture(path, weight=1, times=(0, 1), quaternion=(0, 0, 0, 1)):
    data = bytearray()
    views, accessors = [], []

    def add(code, values, shape, count, component, normalized=False):
        while len(data) % 4:
            data.append(0)
        raw = struct.pack("<" + code * len(values), *values)
        views.append({"buffer": 0, "byteOffset": len(data), "byteLength": len(raw)})
        data.extend(raw)
        accessors.append({"bufferView": len(views)-1, "type": shape, "count": count, "componentType": component})
        if normalized:
            accessors[-1]["normalized"] = True
        return len(accessors)-1

    position = add("f", [0, 0, 0, 1, 0, 0, 0, 1, 0], "VEC3", 3, 5126)
    indices = add("H", [0, 1, 2], "SCALAR", 3, 5123)
    joints = add("B", [0] * 12, "VEC4", 3, 5121)
    weights = add("B", [round(weight * 255), 0, 0, 0] * 3, "VEC4", 3, 5121, normalized=True)
    input_id = add("f", times, "SCALAR", 2, 5126)
    output = add("f", quaternion * 2, "VEC4", 2, 5126)
    doc = {
        "asset": {"version": "2.0"},
        "scene": 0, "scenes": [{"nodes": [0, 1]}],
        "nodes": [{"name": "hips"}, {"name": "fixture", "mesh": 0, "skin": 0}],
        "meshes": [{"primitives": [{"indices": indices, "attributes": {
            "POSITION": position, "JOINTS_0": joints, "WEIGHTS_0": weights,
        }}]}],
        "skins": [{"joints": [0]}],
        "animations": [{"name": "Turn", "samplers": [{"input": input_id, "output": output}],
                        "channels": [{"sampler": 0, "target": {"node": 0, "path": "rotation"}}]}],
        "buffers": [{"byteLength": len(data)}], "bufferViews": views, "accessors": accessors,
    }
    if path.suffix == ".gltf":
        doc["buffers"][0]["uri"] = "data:application/octet-stream;base64," + base64.b64encode(data).decode()
        path.write_text(json.dumps(doc), encoding="utf-8")
    else:
        encoded = json.dumps(doc).encode()
        encoded += b" " * (-len(encoded) % 4)
        data.extend(b"\0" * (-len(data) % 4))
        path.write_bytes(struct.pack("<4sII", b"glTF", 2, 28 + len(encoded) + len(data)) +
                         struct.pack("<I4s", len(encoded), b"JSON") + encoded +
                         struct.pack("<I4s", len(data), b"BIN\0") + data)
    return doc


class ValidateCli(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)

    def run_validator(self, script, *args, code=0):
        completed = subprocess.run([sys.executable, str(SCRIPTS / script), *map(str, args)],
                                   capture_output=True, text=True, timeout=15)
        self.assertEqual(completed.returncode, code, completed.stdout + completed.stderr)
        return json.loads(completed.stdout) if completed.stdout else completed.stderr

    def test_good_skin_and_animation_in_both_containers(self):
        for suffix in (".gltf", ".glb"):
            path = self.root / ("hero" + suffix)
            fixture(path)
            model = self.run_validator("validate_model.py", path, "--require-skin", "--joint", "hips",
                                       "--strict", "--max-triangles", "1")
            self.assertEqual(model["metrics"]["triangles"], 1)
            self.assertEqual(model["quality"]["status"], "incomplete")
            animation = self.run_validator("validate_animations.py", path, "--require-clip", "Turn")
            self.assertEqual(animation["clips"][0]["duration_seconds"], 1)

    def test_fails_when_weights_are_not_normalized(self):
        path = self.root / "bad.glb"
        fixture(path, weight=.72)
        report = self.run_validator("validate_model.py", path, code=1)
        self.assertTrue(any("weights" in message for message in report["errors"]))

    def test_fails_bad_timeline_or_rotation(self):
        path = self.root / "bad.glb"
        fixture(path, times=(.7, .7))
        report = self.run_validator("validate_animations.py", path, code=1)
        self.assertIn("strictly increasing", report["errors"][0])
        fixture(path, quaternion=(0, 0, 0, .5))
        report = self.run_validator("validate_animations.py", path, code=1)
        self.assertIn("non-unit quaternion", report["errors"][0])

    def test_distinguishes_procedural_animation_from_missing_clips(self):
        path = self.root / "procedural.gltf"
        doc = fixture(path)
        doc.pop("animations")
        path.write_text(json.dumps(doc), encoding="utf-8")
        result = self.run_validator("validate_animations.py", path)
        self.assertIn("procedural", result["warnings"][0])
        required = self.run_validator("validate_animations.py", path, "--require-animations", code=1)
        self.assertIn("embedded", required["errors"][0])

    def test_scoring_leaves_missing_tests_unrated(self):
        path = self.root / "hero.glb"
        review = self.root / "review.json"
        fixture(path)
        scores = {name: {"score": 86, "evidence": ["fixture test evidence"]} for name in CRITERIA}
        scores["mobile"] = None
        review.write_text(json.dumps(scores), encoding="utf-8")
        missing = self.run_validator("validate_model.py", path, "--review", review, "--require-review", code=1)
        self.assertEqual(missing["quality"]["missing"], ["mobile"])
        self.assertIsNone(missing["quality"]["overall_score"])
        scores["mobile"] = {"score": 66, "evidence": ["fixture mobile evidence"]}
        review.write_text(json.dumps(scores), encoding="utf-8")
        passed = self.run_validator("validate_model.py", path, "--review", review, "--min-score", "84")
        self.assertEqual(passed["quality"]["overall_score"], 84)
        failed = self.run_validator("validate_model.py", path, "--review", review, "--min-score", "85", code=1)
        self.assertEqual(failed["quality"]["status"], "below_threshold")

    def test_reports_damaged_container(self):
        path = self.root / "corrupt.glb"
        path.write_bytes(b"glTF-invalid")
        self.assertIn("GLB", self.run_validator("validate_model.py", path, code=2))

    def test_sparse_accessor_combines_overrides_with_zeros(self):
        path = self.root / "sparse.gltf"
        data = b"\x01\0\0\0" + struct.pack("<3f", 4, 5, 6)
        doc = {
            "asset": {"version": "2.0"},
            "buffers": [{"byteLength": len(data), "uri": "data:;base64," + base64.b64encode(data).decode()}],
            "bufferViews": [{"buffer": 0, "byteLength": 1},
                            {"buffer": 0, "byteOffset": 4, "byteLength": 12}],
            "accessors": [{"componentType": 5126, "count": 3, "type": "VEC3", "sparse": {
                "count": 1, "indices": {"bufferView": 0, "componentType": 5121}, "values": {"bufferView": 1}}}],
        }
        path.write_text(json.dumps(doc), encoding="utf-8")
        self.assertEqual(Gltf(path).values(0), [(0, 0, 0), (4, 5, 6), (0, 0, 0)])


if __name__ == "__main__":
    unittest.main()
