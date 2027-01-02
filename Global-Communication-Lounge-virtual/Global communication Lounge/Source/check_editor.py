"""Playwright smoke test for the editable tour and its two download formats."""
from pathlib import Path
from tempfile import TemporaryDirectory
import json
import math
import struct

from playwright.sync_api import sync_playwright


def check_editor(browser):
    errors = []
    walls = ('Window wall', 'Map wall', 'Entrance wall', 'Sink wall')

    def open_editor(path):
        tab = browser.new_page(viewport={'width': 960, 'height': 740})
        tab.set_default_timeout(90000)
        tab.on('pageerror', lambda e: errors.append(str(e)))
        tab.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        tab.set_content(path.read_text(encoding='utf-8'))
        assert tab.locator('canvas').count() == 1, errors
        if tab.locator('#panel').is_hidden():
            tab.click('#edit')
        tab.locator('#selection').wait_for(state='visible')
        return tab

    def labels():
        return page.locator('#pick option').all_text_contents()

    def pick(label):
        assert label in labels(), label
        page.select_option('#pick', label=label)
        assert page.inner_text('#pick option:checked') == label

    def selection():
        # Wait for the next outline update after the camera refits the plan.
        page.evaluate('() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))')
        box = page.locator('#selection').bounding_box()
        assert box and box['width'] > 0 and box['height'] > 0, box
        return box

    def center(box, axis):
        return box[axis] + box['width' if axis == 'x' else 'height'] / 2

    def resize(control):
        slider = page.locator('#' + control)
        output = '#' + control + 'Pct'
        previous = page.inner_text(output)
        slider.press('ArrowRight')
        current = page.inner_text(output)
        assert current != previous and current.strip().endswith('%'), (control, previous, current)
        return current

    def download(button, target):
        with page.expect_download(timeout=90000) as job:
            page.click(button)
        job.value.save_as(target)

    page = open_editor(Path(__file__).with_name('lounge-editor.html'))
    try:
        assert set(walls).issubset(labels())
        # Drag on the window wall itself, away from its two corner projections.
        pick('Window wall')
        before = selection()
        x = before['x'] + .215 * before['width']
        y = center(before, 'y')
        page.mouse.move(x, y)
        page.mouse.down()
        page.mouse.move(x + 11, y - 19, steps=2)
        page.mouse.up()
        after = selection()
        assert page.inner_text('#pick option:checked') == 'Window wall'
        assert center(after, 'y') < y - 2, (before, after)
        assert abs(center(after, 'x') - center(before, 'x')) < 3, (before, after)
        page.click('#undo')
        assert abs(center(selection(), 'y') - y) < 1
        page.click('#redo')
        assert abs(center(selection(), 'y') - center(after, 'y')) < 1

        length = resize('length')
        height = resize('wallHeight')
        # Opposite wall outlines should have the same extent. The four
        # midpoints must still define a closed rectangle after the edit.
        boxes = []
        for label in walls:
            pick(label)
            boxes.append(selection())
        top, right, bottom, left = boxes
        assert abs(top['width'] - bottom['width']) < 2, boxes
        assert abs(right['height'] - left['height']) < 2, boxes
        width = center(right, 'x') - center(left, 'x')
        depth = center(bottom, 'y') - center(top, 'y')
        assert width > 80 and depth > 60
        assert abs(top['width'] - width) < 24 and abs(right['height'] - depth) < 24, boxes
        assert abs(center(top, 'x') - center(bottom, 'x')) < 2, boxes
        assert abs(center(left, 'y') - center(right, 'y')) < 2, boxes

        for label in ('Map wall', 'Sink wall'):
            pick(label)
            assert page.inner_text('#wallHeightPct') == height
        pick('Entrance wall')
        assert page.inner_text('#lengthPct') == length

        original = labels()
        page.select_option('#catalog', label='Round table')
        page.click('#add')
        assert 'Round table 2' in labels() and len(labels()) == len(original) + 1
        pick('Round table 2')
        page.click('#duplicate')
        assert 'Round table 3' in labels() and len(labels()) == len(original) + 2
        pick('Round table 3')
        page.click('#delete')
        assert 'Round table 3' not in labels() and 'Round table 2' in labels()
        page.click('#undo')
        assert 'Round table 3' in labels()

        # Remove a built-in object, prove it can be recovered, and keep
        # the deletion on the final save so the reload checks both cases.
        pick('Round table')
        page.click('#delete')
        assert 'Round table' not in labels()
        page.click('#undo')
        assert 'Round table' in labels()
        page.click('#redo')
        expected = sorted(labels())
        assert 'Round table' not in expected
        assert {'Round table 2', 'Round table 3'}.issubset(expected)

        with TemporaryDirectory() as folder:
            html = Path(folder) / 'edited.html'
            download('#save', html)
            page.close()
            page = open_editor(html)
            assert sorted(labels()) == expected
            pick('Window wall')
            assert page.inner_text('#lengthPct') == length
            assert page.inner_text('#wallHeightPct') == height
            pick('Map wall')
            assert abs(selection()['height'] - right['height']) < 2
            room = json.loads(page.text_content('#layout-data'))['room']
            pick('Round table 2')
            assert page.locator('#duplicate').is_enabled() and page.locator('#delete').is_enabled()
            model = Path(folder) / 'edited.glb'
            download('#model', model)
            buf = model.read_bytes()
            magic, version, size, chunk, kind = struct.unpack_from('<4sIIII', buf)
            assert (magic, version, size, kind) == (b'glTF', 2, len(buf), 0x4E4F534A)
            gltf = json.loads(buf[20:20 + chunk])
            names = [n.get('name', '') for n in gltf['nodes']]
            assert {'Ceiling', 'Automatic sliding doors', 'Center window column'}.issubset(names)
            assert sum(n.startswith('Round table') for n in names) == 2, [n for n in names if 'Round' in n]
            # Verify exported 3D wall transforms as well as the plan controls.
            plan = json.loads(Path(__file__).with_name('footprint.json').read_text())
            west, east, north, south, height_pct = room
            sx = (east - west) / (plan['eastX'] - plan['westX'])
            sz = (south - north) / plan['depth']
            sy = height_pct / 100
            assert north < -plan['depth']/2 and sx > 1 and sy > 1
            nodes = {n.get('name'): n for n in gltf['nodes']}
            for name, axis, coord, scale in [('Window wall', 2, north, sx), ('Hall wall', 2, south, sx),
                                              ('Left wall', 0, west, sz), ('Map wall', 0, east, sz)]:
                assert math.isclose(nodes[name]['translation'][axis], coord, abs_tol=1e-6), name
                assert all(math.isclose(a, b) for a, b in zip(nodes[name]['scale'], (scale, sy, 1)))
            assert math.isclose(nodes['Ceiling']['translation'][1], plan['height']*(sy-1))
            assert nodes['Round table 2']['translation'] != nodes['Round table 3']['translation']
            for name in ('Round table 2', 'Round table 3'):
                assert nodes[name].get('scale', [1, 1, 1]) == [1, 1, 1]
        assert not errors, errors
        print('Verified connected wall edits, object changes, undo/redo, HTML reload and GLB export.', flush=True)
    finally:
        if not page.is_closed():
            page.close()


if __name__ == '__main__':
    with sync_playwright() as p:
        chromium = p.chromium.launch(executable_path='/usr/bin/chromium',
                                     args=['--enable-unsafe-swiftshader'])
        try:
            check_editor(chromium)
        finally:
            chromium.close()
