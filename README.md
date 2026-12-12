# MLS Quest · The Control Group

A two-lead hospital mystery with an isometric hospital, a walkable town and nine practice activities. The game runs offline and draws its own pixel art. No package installation, build step or server is needed.

## Play

Download the repository using **Code → Download ZIP**, extract it and open **index.html** in Chrome or Edge. Keep the assets, CSS and JS directories beside it. Saves are local to the browser and address.

- Choose Alex for Hematology or Jo for Chemistry. Use **Menu → Title screen → Switch lead** to change routes. Each shift has its own checkpoint. An interrupted station restarts at its beginning.
- Walk with WASD or the arrow keys, or tap a floor tile. Use **E** to interact, **Q** to follow the objective, **J** for notes, **M** for the map and **Esc** to go back. Tab and Enter select buttons.
- Use **Menu → Rotations** to practise any station with either lead. Practice does not change the story score.
- Answer the call at the end of a shift. Choose **After hours** on the title screen to return to the investigation. A numbered destination sends your character to that hotspot. **Map → Walk outside** lets you explore on foot. Tap a building sign to enter or use the map for fast travel.
- Play both routes. Compare discoveries in **Notes** and switch perspectives when a clue belongs to the other lead. **Night Dash** is an independent arcade run.

## Source map

| Folder | What lives there |
| --- | --- |
| [assets/portraits](assets/portraits/) | Dialogue portraits and alternate poses. Each tile is 160 pixels square. |
| [js/art](js/art/) | [Cast](js/art/characters.js), [walking sprites](js/art/ward-actors.js), [portraits](js/art/dialogue.js), [patient bed](js/art/patient-bed.js), [projection and lighting](js/art/isometric.js), [bench equipment](js/art/fixtures.js), [blood cells](js/art/blood-cells.js), [town interiors](js/art/town.js), [street facades](js/art/streets.js) and [cutaways](js/art/story-panels.js) |
| [js/hospital](js/hospital/) | Floor plan, pathfinding, access rules and scene composition |
| [js/story](js/story/) | Clinical cases, shift progression, evidence and location actions. Contains spoilers. |
| [js/investigation](js/investigation/) | Walking, interaction, puzzles and the finale |
| [js/stations](js/stations/) | One file per activity or related pair, plus the shared station controller and practice menu |
| [js/ui](js/ui/) | Menus, journal, floor directory and results |
| [js/core](js/core/) | Drawing primitives, bitmap lettering, input, local saves and synthesized audio |
| [js/arcade](js/arcade/) | Night Dash |
| [css](css/) | Full-screen layout and canvas presentation |
| [tests](tests/) | Browser simulation, case walkthroughs, investigation, map and save regression tests |

The HTML shell loads classic scripts in dependency order to support opening the game directly from disk. [main.js](js/main.js) loads last and owns the render loop. Keep new filenames in index.html so tests and the offline export load the same code.

## Development

Run `node tests/game.cjs` from the project root with Node 22. The tests simulate input at desktop and mobile sizes without rendering pixels. Check artwork separately in a browser.

To export an optional portable single HTML file, run `node tools/export.cjs`. It creates `dist/MLS-Quest.html`. Edit the source files, then regenerate that copy.

## Educational scope

The cases are fictional. These are visual puzzles, not laboratory instructions or clinical assessments. Follow local procedures and supervised training in practice.

- The gallery deliberately shows one example of each major white-cell type. Their proportions are artificial. See [Leeds Histology Guide](https://histology.leeds.ac.uk/home/blood/blood_wbc/) and [MedlinePlus](https://medlineplus.gov/ency/article/003657.htm).
- Entry and exit illustrate [hand hygiene](https://www.cdc.gov/clean-hands/hcp/clinical-safety/index.html). Equipment depends on exposure risk. The bubble puzzle is not a timer.
- The fictional exit checklist uses the three relevant items from the [UMass EHS PPE guide](https://ehs.umass.edu/sites/default/files/Donning%20and%20Doffing%20PPE%20for%20Biological%20Materials%20Fact%20Sheet.pdf). Local procedures vary.
- Label matching illustrates two identifiers. The wheel assumes equal weights. Matching icons illustrates a fictional alert and cannot identify an organism.
- The [quality control](https://www.law.cornell.edu/cfr/text/42/493.1256) puzzle shows a single simplified rule. Identifying a flag does not release a result.
- Tracking codes cannot establish [transfusion compatibility](https://professionaleducation.blood.ca/en/transfusion/clinical-guide/pre-transfusion-testing). The call checks read-back discrepancies only.
