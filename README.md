# MLS Quest

Download the repository, extract it and open **index.html** in a browser. Keep the CSS and JavaScript folders beside it. No build or server is required.

Choose **Start shift** to play one of two cases. Use arrows or WASD to walk, E to interact, Q to navigate to the objective and J for your notebook. You can also tap the floor and controls. **Night Dash** is a separate arcade run. Switch lanes to collect stars and avoid barriers.

## Find the code

| Where | What to edit |
| --- | --- |
| [Character art](js/art/characters.js) | Palettes, faces, uniforms, walk poses and portrait frames |
| [Hospital art](js/art/hospital-interior.js) | Rooms, equipment and lighting |
| [Floor plan](js/hospital/floor-plan.js) | Doors, stations and character positions |
| [Case scripts](js/story/cases.js) | Case order, dialogue and learning notes |
| [Stations](js/stations/) | Individual activities including the [blood film](js/stations/blood-film.js) |
| [Night Dash](js/arcade/night-dash.js) | Arcade scoring, movement and obstacles |
| [Interface](js/ui/) | Menus, controls on screen and results |
| [Core](js/core/) | Canvas, input, audio and save handling |
| [Main loop](js/main.js) | Startup, scene switching and animation |

The classic scripts share one browser scope and load in the order listed in index.html. Keep main.js last. Run `node tests/game.cjs` from this directory to exercise the game without installing packages.

## Educational scope

The cases are fictional. These are visual puzzles, not laboratory instructions or clinical assessments. Follow local procedures and supervised training in practice.

- The gallery deliberately shows one example of each major white-cell type. Their proportions are artificial. See [Leeds Histology Guide](https://histology.leeds.ac.uk/home/blood/blood_wbc/) and [MedlinePlus](https://medlineplus.gov/ency/article/003657.htm).
- Entry and exit illustrate [hand hygiene](https://www.cdc.gov/clean-hands/hcp/clinical-safety/index.html). Equipment depends on exposure risk. The bubble puzzle is not a timer.
- Label matching illustrates two identifiers. The wheel assumes equal weights. Matching icons illustrates a fictional alert and cannot identify an organism.
- The [quality control](https://www.law.cornell.edu/cfr/text/42/493.1256) puzzle shows a single simplified rule. Identifying a flag does not release a result.
- Tracking codes cannot establish [transfusion compatibility](https://professionaleducation.blood.ca/en/transfusion/clinical-guide/pre-transfusion-testing). The call checks read-back discrepancies only.
