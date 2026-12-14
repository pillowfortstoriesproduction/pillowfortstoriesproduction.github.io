# Pillow Fort Stories handoff

The website is a static GitHub Pages site. The playroom in `index.html#playroom` animates the original watercolor rabbit with CSS and JavaScript. Visitors can say hi, wiggle the rabbit’s ears, and pick one of three books. The site runs without Blender or a build step.

- `index.html`, `styles.css`, and `fort.js` contain the playroom markup, styling, and interactions.
- `assets/pillow-fort-stories.jpeg` is the original watercolor. `assets/fort-reading-backdrop.webp` is the matching background used behind the animated rabbit layers.
- There is no Blender scene in the repository yet. If the next task is to create one, save the editable scene in `blender/` and use the watercolor as the visual reference. Keep any web-ready exports separate from the editable source. Record the Blender version, external dependencies, and render paths in the pull request. Use relative asset paths or pack files where practical so another computer can reopen the scene.
- To preview the site locally, serve the repository with `python3 -m http.server 8000` (`py -m http.server 8000` on Windows if you use the Python launcher). Open `http://localhost:8000/#playroom`. Check the rabbit controls, motion pause and reduced-motion behavior, and the layout on desktop and mobile when changing the playroom.

## First session on Sonny’s computer

1. Open the project in Codex. If there is no local copy, clone `https://github.com/pillowfortstoriesproduction/pillowfortstoriesproduction.github.io.git`. Read [AGENTS.md](AGENTS.md) for the sync and handoff steps. Pushing a branch requires GitHub write access.
2. Check whether Blender is already installed. If it is, launch it and record the version. Otherwise, detect the computer’s OS and architecture and install a compatible stable Blender release from the [official Blender download page](https://www.blender.org/download/). If a shared scene has since been added, check its recorded Blender version before choosing your release.
3. Follow Blender’s [installation guide](https://docs.blender.org/manual/en/latest/getting_started/installing/). On macOS, open the disk image and move Blender to Applications. On Windows, run the installer or extract the portable ZIP. On Linux, extract the matching official package and run `blender`. If the computer requires Sonny to approve an installer or grant access, tell him which prompt is waiting.
4. Launch Blender, confirm it reaches the startup scene, and report the version to Sonny. If you’re starting animation work, open or create the scene on your task branch and leave your progress in its draft pull request.

Sonny can paste this into Codex when he opens the project.

> Open this repo, read `AGENTS.md` and `HANDOFF.md`, sync the repo, and set up Blender on this computer. Tell me which version opens and where to pick up the latest work.
