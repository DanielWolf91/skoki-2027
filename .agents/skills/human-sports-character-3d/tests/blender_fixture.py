"""Generate a small skinned mesh with one animation for background-mode smoke tests."""
import sys
from pathlib import Path

import bpy

output = Path(sys.argv[sys.argv.index("--") + 1])
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.object.armature_add()
rig = bpy.context.object
rig.name = "Fixture Rig"
bone = rig.pose.bones[0]
bone.name = "hips"
bone.location.x = 0
bone.keyframe_insert(data_path="location", frame=1)
bone.location.x = .18
bone.keyframe_insert(data_path="location", frame=18)
rig.animation_data.action.name = "Stride"
bpy.context.scene.frame_start, bpy.context.scene.frame_end = 1, 18
bpy.context.scene.frame_set(1)

bpy.ops.mesh.primitive_uv_sphere_add(segments=28, ring_count=20)
obj = bpy.context.object
obj.name = "Body Fixture"
obj.parent = rig
group = obj.vertex_groups.new(name="hips")
group.add(list(range(len(obj.data.vertices))), 1, "REPLACE")
modifier = obj.modifiers.new("Skin", "ARMATURE")
modifier.object = rig
shared = bpy.data.materials.new("Shared cloth")
obj.data.materials.append(shared)
obj.data.materials.append(shared)
obj.data.materials.append(bpy.data.materials.new("Unused"))
for polygon in obj.data.polygons:
    polygon.material_index = polygon.index % 2
bpy.ops.wm.save_as_mainfile(filepath=str(output))
