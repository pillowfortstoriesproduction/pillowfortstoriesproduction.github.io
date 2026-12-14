# Pillow Fort Stories handoff

The website is a static GitHub Pages site. The playroom in `index.html#playroom` animates the original watercolor rabbit with CSS and JavaScript. Visitors can say hi, wiggle the rabbit’s ears, and pick one of three books. The site runs without Blender or a build step.

- `index.html`, `styles.css`, and `fort.js` contain the playroom markup, styling, and interactions.
- `assets/pillow-fort-stories.jpeg` is the original watercolor. `assets/fort-reading-backdrop.webp` is the matching background used behind the animated rabbit layers.
- There is no Blender scene in the repository yet. If the next task is to create one, save the editable scene in `blender/` and use the watercolor as the visual reference. Keep any web-ready exports separate from the editable source. Record the Blender version, external dependencies, and render paths in the pull request. Use relative asset paths or pack files where practical so another computer can reopen the scene.
- To preview the site locally, serve the repository with `python3 -m http.server 8000` (`py -m http.server 8000` on Windows if you use the Python launcher). Open `http://localhost:8000/#playroom`. Check the rabbit controls, motion pause and reduced-motion behavior, and the layout on desktop and mobile when changing the playroom.

## Check Blender and connect it to Codex

1. Open the project in Codex. If there is no local copy, clone `https://github.com/pillowfortstoriesproduction/pillowfortstoriesproduction.github.io.git`. Read [AGENTS.md](AGENTS.md) for the sync and handoff steps. Pushing a branch requires GitHub write access.
2. Sonny has installed Blender. Launch his copy and record the version from **Help → About Blender** or `blender --version`. If a shared scene is available, check its recorded Blender version before opening it.
3. Check `codex mcp list` and Blender’s **Edit → Preferences → Add-ons** for an existing Blender integration. If either part is missing, follow the manual setup for [MCP for Blender](https://github.com/ahujasid/mcp-for-blender#manual-setup-in-case-the-automatic-setup-doesnt-work). Use the [official uv installation guide](https://docs.astral.sh/uv/getting-started/installation/) if `uvx` is missing.
4. Register the MCP server and install the Blender add-on if needed. If Codex cannot find `uvx` on startup, use its absolute path in the registration command. The settings below keep the connection local and disable MCP telemetry.

   ```sh
   codex mcp add blender --env BLENDER_HOST=127.0.0.1 --env DISABLE_TELEMETRY=true --env BLENDER_MCP_SAFE_MODE=1 -- uvx mcp-for-blender
   uvx mcp-for-blender install-addon
   ```

5. Enable **MCP for Blender** in Blender’s add-on preferences. In the 3D viewport, press `N`, open the **MCP for Blender** tab, and start the server if needed. Keep the listener on the same computer. Each Codex session controls its own Blender instance and shares project work through GitHub.
6. Restart Codex so it loads the new server. With Blender open, use the Blender MCP tools to read the startup scene and confirm its objects are returned. Report the Blender version and connection result to Sonny. If starting animation work, open or create the scene on your task branch and leave your progress in its draft pull request.

Sonny can paste this into Codex when he opens the project.

> Open this repo, read `AGENTS.md` and `HANDOFF.md`, and sync the repo. Verify my existing Blender installation, connect it to Codex through MCP, and read the startup scene to test the connection. Tell me the Blender version and where to pick up the latest work.
