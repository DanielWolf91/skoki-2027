import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
SCRIPTS = HERE.parent / "scripts"
sys.path.insert(0, str(SCRIPTS))
from gltf_io import Gltf


class BlenderPipeline(unittest.TestCase):
    def setUp(self):
        if not os.environ.get("RUN_BLENDER_TESTS"):
            self.skipTest("Set RUN_BLENDER_TESTS=1 to exercise Blender")
        self.blender = shutil.which(os.environ.get("BLENDER", "blender"))
        if not self.blender:
            self.fail("Blender executable is required for this test")

    def run_script(self, script, *args, success=True):
        cmd = [self.blender, "--background", "--factory-startup", "--disable-autoexec", "--python-exit-code",
               "3", "--python", str(script), "--", *map(str, args)]
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=90)
        if success:
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        else:
            self.assertNotEqual(result.returncode, 0, result.stdout + result.stderr)
        records = [json.loads(line) for line in result.stdout.splitlines() if line.startswith("{")]
        return records[-1] if records else None

    def validate(self, model):
        for script, flags in (("validate_model.py", ["--require-skin", "--joint", "hips"]),
                              ("validate_animations.py", ["--require-clip", "Stride"])):
            result = subprocess.run([sys.executable, str(SCRIPTS / script), str(model), *flags],
                                    capture_output=True, text=True, timeout=25)
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_pipeline(self):
        with tempfile.TemporaryDirectory() as workspace:
            root = Path(workspace)
            source = root / "fixture.blend"
            self.run_script(HERE / "blender_fixture.py", source)
            original = source.read_bytes()
            plain = root / "source.glb"
            before = self.run_script(SCRIPTS / "export_glb.py", source, plain)
            self.assertEqual(before["skins"], 1)
            self.validate(plain)
            self.run_script(SCRIPTS / "export_glb.py", source, plain, success=False)
            static = root / "static.glb"
            self.run_script(SCRIPTS / "export_glb.py", plain, static, "--static")
            self.assertFalse(Gltf(static).document.get("animations"))
            optimized = root / "optimized.glb"
            report = self.run_script(SCRIPTS / "optimize_model.py", source, optimized, "--max-influences", "4")
            self.assertEqual(report["removed_material_slots"], 2)
            self.assertGreater(before["primitives"], report["primitives"])
            self.validate(optimized)
            levels = self.run_script(SCRIPTS / "generate_lod.py", source, root / "lod", "--ratios", ".6,.3")["levels"]
            self.assertGreater(before["triangles"], levels[0]["triangles"])
            self.assertGreater(levels[0]["triangles"], levels[1]["triangles"])
            for level in levels:
                self.validate(level["output"])
            self.assertEqual(source.read_bytes(), original)


if __name__ == "__main__":
    unittest.main()
