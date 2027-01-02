# Global Communication Lounge

Open **lounge-editor.html** in a browser with WebGL 2 to start editing. **lounge.html** starts inside the lounge at the windows. Both files contain the complete tour, including the editor, scripts, map data and textures. They can run offline or on a static web host.

## Edit the room

Open **lounge-editor.html** or select **Edit layout** from the tour. Choose an item from the first menu or click it on the plan. A white border shows the current selection. The menu helps with narrow walls and overlapping objects.

### Move and resize the main walls

1. Under **Perimeter walls**, choose **Window wall**, **Map wall**, **Entrance wall** or **Sink wall**. The same walls can be selected along the outside edge of the plan.
2. Drag the selected wall inward or outward. The opposite wall stays in place. The two adjacent walls, floor and ceiling adjust so the room stays closed.
3. Use **Length** to resize a wall from its midpoint. The opposite wall changes length to match. **Height** raises or lowers all four walls and the ceiling together. The controls show percentages of this model’s original size. **Reset room** on a perimeter wall restores the original room envelope.
4. Select one of the four **Wall projections** to slide it along its supporting wall or change its **Width** and **Depth** independently. At 100% depth, the right window projection lines up with the column that carries the clock. Reduce the entrance projection’s width before sliding it.

The perimeter stays rectangular. The windows and doors resize with their walls. Furniture keeps its size and follows its relative position in the room. Moving walls inward can cause overlap. Check clearances in **View in 3D**, particularly around the washbasin, windows and shelves.

### Furnish the room

- Choose a type of furniture in the menu beside **Add furniture**, then press **Add furniture**. The editor looks for free space near the center.
- Select a piece and choose **Duplicate** to place a copy nearby at the same angle. You can also use Ctrl+D or Command+D. If there is too little room, the editor places the piece near the center and displays a warning.
- Drag a piece to position it or use the arrow keys for small adjustments. Hold Shift for a larger step. The rotation buttons turn the selected piece by 15 degrees. Tabletop items move with their tables, and chairs move independently.
- **Delete** removes the selected furnishing. Undo and redo work for original furnishings, new pieces and walls. Deleting an original piece leaves its design available in the catalog.

### View and save

Drag the empty floor to pan and pinch or scroll to zoom. Choose **View in 3D** to inspect your changes. **Save HTML** downloads a standalone, editable tour. Open the downloaded file to continue working. **Export GLB** downloads your current 3D model for other design software. Unsaved changes last until you close or reload the page.

## Inspect the projections

The four red areas in the sketch are modeled as teal wall projections. Look at **Windows** for the two ends of the window wall, **Shelves** for the long entrance wall, and **Sink** for the narrow projection alongside the basin. The projections extend from floor to ceiling, with a recess around the existing shelving, notice board, printer and dispenser. The recess is an interpretation that keeps the furnishings in their previous positions. The cutaway and plan show low sections of hidden walls.

**Overview** is a rotatable cutaway. **Floor plan** shows the layout from above. **Entrance**, **Lounge**, **Tatami**, **Calligraphy**, **Office**, **Sink**, **Windows** and **Shelves** are fixed viewpoints. Drag to look around, pinch or scroll to zoom and use the circular arrow to reset the current view. A two-finger drag, right drag or Shift-drag pans the cutaway. The arrow keys, +, − and Home also work.

## What is estimated

Four photographs and an unmeasured sketch informed the model. The proportions, wall offsets and clearances are approximate. The sink-side projection has roughly the footprint of the basin. The nearby partition is modeled as a freestanding board. The small green area adjoining the left window projection is shown as a tentative two-part preparation surface on the existing table. The images do not establish the presence of an extractor, kitchen cabinet or separate bathroom.

This arrangement combines calligraphy materials and the drinks table from two events with the usual lounge furniture. No people or original photos are included. Printed notices, book covers and scenery are illustrative. Verify the room on site before using the model for construction or clearance decisions.

## Blender and exchange files

- **Models/lounge.blend** contains packed textures, eight cameras, lights and a note titled **START HERE - Editing the lounge** in the Text Editor. Expand collection **10** to select a projection by name. Open **N → Item → Dimensions** to change its size. Wall parents are in collections **01–03**. For furniture, select a named parent in **04–06** and use G then Shift+Z to move it across the floor, or R then Z to rotate it.
- The Blender file opens as a cutaway. Use the Outliner eye icons to show the entrance, ceiling, exterior hall and saved views. The camera view named **View - Window wall** shows the matching window projections.
- **Models/lounge.glb** is an open-top exchange model. **Models/complete.glb** also includes the ceiling and corridor. The browser viewer supplies its own navigation, lighting, labels and live mirror. Edits to the Blender project and browser files are independent.

## Rebuild and test

In the Source folder, install Node.js, Python with Playwright and Chromium at /usr/bin/chromium. Run `npm ci`, then `npm run build`. Run `npm test` to export both GLBs, check solid wall geometry and embedded resources, exercise the editor including furniture changes, perimeter resizing and saved copies, and capture all ten views at desktop and phone sizes. The intermediate test.html is for testing only. Run `blender -b --factory-startup --python-exit-code 1 --python blender_model.py` with Blender 4.3 to generate and verify the Blender project.

The scene uses illustrative units with +Y up, +X toward the map wall and +Z toward the entrance. It uses Three.js with Natural Earth country outlines from world-atlas and topojson-client. Library notices are embedded in the HTML.

The earlier Arabic floor plan in Archive predates the updated wall projections. Its separate drawing and capture scripts are retained for reference.
