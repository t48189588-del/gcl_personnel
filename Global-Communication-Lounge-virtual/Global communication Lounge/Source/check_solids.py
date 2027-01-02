"""Geometry checks for the two self-contained lounge GLB exports."""
import json
import math
from pathlib import Path
import struct


def check_solids(model, data, offset):
    plan = json.loads(Path(__file__).with_name('footprint.json').read_text())
    nodes = model['nodes']
    named = {n.get('name'): i for i, n in enumerate(nodes)}
    parents = {j: i for i, n in enumerate(nodes) for j in n.get('children', [])}
    names = ['Window left', 'Window right', 'Entrance', 'Sink']
    groups = [n['name'] for n in nodes if n.get('name', '').startswith('Projection - ')]
    assert sorted(groups) == sorted('Projection - ' + s for s in names), groups
    assert 'Designated zones' not in named

    def cross(a, b):
        x, y, z = a
        u, v, w = b
        return y*w-z*v, z*u-x*w, x*v-y*u

    def points(i, solid=False, count=None):
        # These Three.js exports use local translation, quaternion and scale.
        # Include the ancestors so a wall or worktop can be rotated/reparented.
        primitive, = model['meshes'][nodes[i]['mesh']]['primitives']
        acc = model['accessors'][primitive['attributes']['POSITION']]
        view = model['bufferViews'][acc['bufferView']]
        start = offset + view.get('byteOffset', 0) + acc.get('byteOffset', 0)
        assert acc['componentType'] == 5126 and acc['type'] == 'VEC3'
        xyz = [struct.unpack_from('<fff', data, start + j*view.get('byteStride', 12))
               for j in range(count or acc['count'])]
        while i is not None:
            node = nodes[i]
            assert 'matrix' not in node
            t = node.get('translation', (0, 0, 0))
            s = node.get('scale', (1, 1, 1))
            x, y, z, w = node.get('rotation', (0, 0, 0, 1))
            q = (x, y, z)
            for j, p in enumerate(xyz):
                v = tuple(a*b for a, b in zip(p, s))
                u = cross(q, v)
                b = cross(q, u)
                xyz[j] = tuple(t[k]+v[k]+2*(w*u[k]+b[k]) for k in range(3))
            i = parents.get(i)
        if solid:
            # Check the signed volume of the exported painted body, ignoring
            # grilles, caps, switches and skirtings. Flat guide planes fail.
            assert primitive.get('mode', 4) == 4
            assert model['materials'][primitive['material']].get('alphaMode', 'OPAQUE') == 'OPAQUE'
            if 'indices' in primitive:
                idx = model['accessors'][primitive['indices']]
                buf = model['bufferViews'][idx['bufferView']]
                at = offset + buf.get('byteOffset', 0) + idx.get('byteOffset', 0)
                fmt = {5121: 'B', 5123: 'H', 5125: 'I'}[idx['componentType']]
                xyz = [xyz[k] for k in struct.unpack_from(f"<{idx['count']}{fmt}", data, at)]
            volume = sum(sum(x*y for x, y in zip(a, cross(b, c)))
                         for a, b, c in zip(xyz[::3], xyz[1::3], xyz[2::3])) / 6
            assert abs(volume) > 1e-5, 'Painted body has no volume'
        return xyz

    def bounds(pts):
        return tuple((min(axis), max(axis)) for axis in zip(*pts))

    def close(a, b):
        assert math.isclose(a, b, abs_tol=1e-5), (a, b)

    west, east = plan['westX'], plan['eastX']
    front = plan['depth']/2
    bodies = {}
    for name in names:
        group = nodes[named['Projection - ' + name]]
        meshes = [i for i in group['children'] if nodes[i].get('name') == 'Painted wall']
        assert meshes, name
        parts = [points(i, solid=True) for i in meshes]
        x, y, z = bodies[name] = bounds(p for part in parts for p in part)
        close(y[0], 0)
        close(y[1], plan['height'])
        for part in parts:
            bx, _, bz = bounds(part)
            if name.startswith('Window'):
                assert bz[0] <= -front+1e-5 < bz[1]
            elif name == 'Entrance':
                close(bz[1], front)
            else:
                close(bx[0], west)

    left, right, entry, sink = (bodies[n] for n in names)
    close(left[0][0], west)
    close(right[0][1], east)
    close(entry[0][1], east)
    assert -1e-5 <= entry[0][0] - (plan['entranceX'] + plan['glassWidth']/2) < .03
    center = bounds(points(named['Center window column']))
    for a, b in zip(right[2], center[2]):
        close(a, b)  # Both rear embed and exposed face must match.
    close(sink[2][1], front)
    counter = bounds(points(named['Solid surface counter']))
    assert -1e-5 <= sink[2][0] - counter[2][1] < .03
    rim = points(named['Recessed porcelain basin'], count=80)
    basin_area = abs(sum(p[0]*q[2]-p[2]*q[0] for p, q in zip(rim, rim[1:]+rim[:1])))/2
    sink_area = math.prod(sink[k][1]-sink[k][0] for k in (0, 2))
    assert math.isclose(sink_area, basin_area, rel_tol=.10), (sink_area, basin_area)
    prep = nodes[named['Possible prep surface']]
    surface = bounds(p for i in prep['children'] for p in points(i))
    assert surface[2][0] >= left[2][1]-1e-5
    assert all(abs(a-b) < .005 for a, b in zip(surface[0], left[0]))
    print(f'Four solid wall projections verified. Right and center depth {right[2][1]-right[2][0]:.3f} m. '
          f'Sink projection {sink_area:.3f} m², basin rim {basin_area:.3f} m².')
