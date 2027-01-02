"""Build the editable version with the upper surfaces on switchable layers."""
from pathlib import Path
import bpy,json
plan=json.loads(Path('footprint.json').read_text())
from math import pi,sin,cos,atan
from mathutils import Vector, Matrix
from itertools import product

def import_check(name,count):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    assert bpy.ops.import_scene.gltf(filepath=str(Path(name).resolve())) == {'FINISHED'}
    assert len(bpy.data.objects)>count and len(bpy.data.images)>15
    assert all(bpy.data.objects.get(k) for k in ['Raised tatami area','Workstations and storage','Calligraphy supplies','Automatic sliding doors'])
    print('Imported',name,len(bpy.data.objects),'objects and',len(bpy.data.images),'images')

import_check('lounge.glb',1800)
import_check('complete.glb',2200)
scene=bpy.context.scene
scene.name='Global Communication Lounge'
scene.unit_settings.system='METRIC'
scene.render.resolution_x=1440
scene.render.resolution_y=960
scene.render.resolution_percentage=100
scene.render.engine='CYCLES'
scene.cycles.samples=96
scene.cycles.use_denoising=False
scene.world=bpy.data.worlds.new('Daylight')
scene.world.color=(.7,.75,.8)
scene.view_settings.view_transform='AgX'

def collection(name):
    c=bpy.data.collections.new(name)
    scene.collection.children.link(c)
    return c

def move(node,c):
    for child in (node,*node.children_recursive):
        for old in list(child.users_collection):
            old.objects.unlink(child)
        c.objects.link(child)
        if child.type=='EMPTY':
            child.empty_display_size=.06
            child.show_in_front=False

shell=collection('01   Floor and walls')
windows=collection('02   Windows')
entry=collection('03   Entrance')
furnishings=collection('04   Tables and seating')
office=collection('05   Workstations and storage')
accents=collection('06   Equipment and displays')
ceiling=collection('07   Ceiling and lights')
hall=collection('08   Exterior hall')
cameras=collection('09   Saved views')
projections=collection('10   Wall projections - select by name')
projections.color_tag='COLOR_04'
furnishings.color_tag='COLOR_05'
office.color_tag='COLOR_06'
wall_features=['Projection - Window left','Projection - Window right',
               'Projection - Entrance','Projection - Sink']
stations=['Activity station','Window worktable','Group station','Walnut writing table']
room=bpy.data.objects['Lounge - illustrative scale']
for node in list(room.children):
    key=node.name
    target=accents
    if key in ['Wood flooring','Map wall','Left wall']:target=shell
    elif key in stations:target=furnishings
    elif key=='Window wall':target=windows
    elif key in ['Hall wall','Automatic sliding doors']:target=entry
    elif key in ['Workstations and storage','Wash station and divider','Freestanding divider']:target=office
    elif key=='Ceiling':target=ceiling
    elif key=='Hall outside the entrance':target=hall
    elif any(w in key.lower() for w in ['chair','table','bench','tatami']):target=furnishings
    move(node,target)
    if node.type=='EMPTY' and target in (furnishings,office,accents):
        # Mesh children retain their local coordinates. Only the parent needs
        # to be selected to move the entire piece and its accessories.
        node.empty_display_type='CIRCLE'
        node.empty_display_size=.12 if key.startswith('Chair') else .19
        node.show_in_front=True
        node['Editing']='Select this parent to move or rotate the whole assembly.'

for old in list(room.users_collection):old.objects.unlink(room)
shell.objects.link(room)
room.empty_display_size=.025
room['Scale']='Photographic estimate only. Verify dimensions on site.'
room['Reference']='Four photographs and a sketch, recreated without people.'
# Blender does not offer the Dimensions fields on an empty. Give each
# projection a parent with exactly eight bounding vertices and no edges or
# faces. Those points do not add a second surface or cast shadows. Keep the
# original hierarchy and place the pivot at the foot of the projection.
bpy.context.view_layer.update()
def projection_control(name):
    assembly=bpy.data.objects[name]
    wall=assembly.parent
    original_world=assembly.matrix_world.copy()
    parts=[ob for ob in assembly.children_recursive if ob.type=='MESH']
    assert wall and parts and assembly.type=='EMPTY',name
    before=[(ob,ob.matrix_world.copy()) for ob in parts]
    corners=[ob.matrix_world @ Vector(p) for ob in parts for p in ob.bound_box]
    limits=[(min(p[i] for p in corners),max(p[i] for p in corners)) for i in range(3)]
    base=Vector((sum(limits[0])/2,sum(limits[1])/2,limits[2][0]))
    bounds=bpy.data.meshes.new(name+' | dimensions')
    bounds.from_pydata([tuple(Vector(v)-base) for v in product(*limits)],[],[])
    bounds.update()
    assembly.name=name+' | components'
    move(assembly,projections)
    control=bpy.data.objects.new(name,bounds)
    projections.objects.link(control)
    control.parent=wall
    # Start with global XYZ as the scale axes regardless of wall orientation.
    control.matrix_parent_inverse=wall.matrix_world.inverted()
    control.matrix_basis=Matrix.Translation(base)
    assembly.parent=control
    assembly.matrix_parent_inverse=Matrix.Identity(4)
    assembly.matrix_basis=Matrix.Translation(-base) @ original_world
    control['Editing']='Object Mode > N > Item > Dimensions. X and Y are floor axes. Z is height.'
    control['Wall']=wall.name
    control['Initial size (m)']=[hi-lo for lo,hi in limits]
    bpy.context.view_layer.update()
    assert (control.dimensions-Vector([hi-lo for lo,hi in limits])).length<1e-4,name
    for ob,world in before:
        assert all((a-b).length<1e-4 for a,b in zip(ob.matrix_world,world)),ob.name

for key in wall_features:
    projection_control(key)
assert all(bpy.data.objects[key].name in furnishings.objects for key in stations)

guide=bpy.data.texts.new('START HERE - Editing the lounge')
guide.use_fake_user=True
guide.write("""GLOBAL COMMUNICATION LOUNGE
Editable study based on four photographs and a sketch. All sizes are estimates.
Save a copy before editing. Units are metres.

MOVE A TABLE, CHAIR OR WORKSTATION
Use Object Mode. In the Outliner at the upper right, expand 04 Tables and
seating, 05 Workstations and storage, or 06 Equipment and displays. Select
the named parent row, such as Activity station, instead of an individual mesh.
Move the pointer over the 3D view, then press G, Shift+Z to slide the entire
assembly across the floor. Click to confirm or press Esc to cancel.
Use R, Z to swivel. Use N > Item to type exact positions or angles.
For example, G, X, 0.2, Enter moves an item 20 cm along X.
Enable Show Overlays in the viewport header to see selection and parent rings.
A station includes the table and its props. The surrounding chairs remain
independent. Ctrl-click their parent rows to move them with the station.

CHANGE THE FOUR WALL PROJECTIONS
Expand collection 10. Select the row named Projection - Window left,
Projection - Window right, Projection - Entrance, or Projection - Sink.
Use the top row for each projection, above the components row. The parent
uses only eight reference vertices, so no extra visible box covers the wall.
Hover over the 3D view and use N > Item > Dimensions to enter the full size.
X runs parallel to the windows. Y runs from the entrance to the windows.
Z is height above the base. Each part scales around its footprint centre.
After changing depth, slide the assembly flush with the wall if necessary.
For window and entrance projections, G then X moves along the wall.
For the sink projection, G then Y moves along the wall.
The parent walls keep their projections attached. Adjacent window openings,
fittings and furniture do not automatically change when wall geometry moves.

WALLS AND VIEWS
01 holds the floor, end and sink walls. 02 holds the window wall. 03 holds
the entrance wall and sliding doors. Select a named wall parent to move it.
For individual details expand that row. Turn on 03 to see the entrance wall.
The eye icons for 03, 07, 08 and 09 start closed for an unobstructed view.
They affect the viewport only. The ceiling and corridor remain in renders.
Show 09, select a camera, hover in the viewport and use Ctrl+Numpad 0
to set the active camera. Numpad 0 toggles the camera view.

Reopen this note in the Text Editor using the text selector in its header.
""")
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type=='TEXT_EDITOR':
            area.spaces.active.text=guide
            area.spaces.active.show_word_wrap=True
guide.cursor_set(0,character=0)

for x in [-5,-2.65,-.30,2.05,4.40]:
    for y in [-1.67,1.67]:
        source=bpy.data.lights.new('Ceiling panel','AREA')
        source.energy=33
        source.shape='RECTANGLE'
        source.size=.32
        source.size_y=1.16
        ob=bpy.data.objects.new('Panel light',source)
        ceiling.objects.link(ob)
        ob.location=(x,y,2.788)
def from_plan(name,key):
    x,z,y,yaw,pitch,lens=plan[key]
    return (name,(x,z,y),yaw,pitch,lens)

for name,xyz,yaw,pitch,horiz in [
    from_plan('Window wall','windowView'),
    from_plan('Entrance wall','entranceView'),
    ('Entrance',(plan['entranceX'],6.88,1.48),0,-.008,1.07),
    ('Lounge',(plan['westX']+1.66,-1.348,1.56),pi/2+.076,-.077,1.25),
    ('From tatami',tuple(plan['tatamiEye'][i] for i in (0,2,1)),pi-plan['tatamiTurn'],plan['tatamiPitch'],plan['tatamiLens']),
    ('Brush writing',(plan['activityX']+1.7,.85,1.534),-pi/2,-.329,.82),
    ('Workstations',(plan['westX']+4.575,-.276,1.598),-pi/2,-.153,1.055),
    ('Sink',(plan['westX']+plan['returnDepth']+1.362,3.218,1.462),-pi/2+.46,-.301,1.203)]:
    cam=bpy.data.cameras.new(name)
    ob=bpy.data.objects.new('View - '+name if name in ('Window wall','Entrance wall') else name,cam)
    cameras.objects.link(ob)
    ob.location=(xyz[0],-xyz[1],xyz[2])
    cam.angle=2*atan(horiz)
    cam.clip_start=.02
    cam.display_size=.25
    direction=Vector((sin(yaw)*cos(pitch),cos(yaw)*cos(pitch),sin(pitch)))
    ob.rotation_euler=direction.to_track_quat('-Z','Y').to_euler()
    if name=='Lounge':scene.camera=ob

bpy.ops.object.select_all(action='DESELECT')
bpy.context.view_layer.objects.active=None
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        space=area.spaces.active
        space.overlay.show_overlays=False
        space.shading.type='SOLID'
        space.shading.color_type='TEXTURE'
        space.shading.show_cavity=True
        space.shading.cavity_type='WORLD'
        space.region_3d.view_perspective='ORTHO'
        space.region_3d.view_location=(0,0,1.1)
        space.region_3d.view_distance=15.9
        space.region_3d.view_rotation=Vector((.41,.78,-.83)).to_track_quat('-Z','Y')
for c in (hall,ceiling,entry,cameras):
    bpy.context.view_layer.layer_collection.children[c.name].hide_viewport=True
bpy.context.preferences.filepaths.save_version=0
bpy.ops.file.pack_all()
dest=Path('lounge.blend').resolve()
bpy.ops.wm.save_as_mainfile(filepath=str(dest),compress=True)
bpy.ops.wm.open_mainfile(filepath=str(dest))
assert bpy.context.scene.camera.name=='Lounge' and len(bpy.data.cameras)==8
assert bpy.data.texts.get('START HERE - Editing the lounge') is not None
for key in wall_features:
    ob=bpy.data.objects[key]
    assert ob.visible_get() and ob.parent and len(ob.children)==1,key
    assert len(ob.data.vertices)==8 and len(ob.data.polygons)==0,key
assert all(im.packed_file for im in bpy.data.images if im.source=='FILE')
print('Verified',dest,len(bpy.data.objects),'objects',len(bpy.data.images),'images')
