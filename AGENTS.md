# Working on Pillow Fort Stories

Read [HANDOFF.md](HANDOFF.md) when you open this repository. It records the current state of the playroom, how to connect Blender to Codex on either computer, and where to find active work.

## Sync and hand off work

- At the start of a session, run `git status --short --branch` and `git fetch origin`. Review incoming changes and [open pull requests](https://github.com/pillowfortstoriesproduction/pillowfortstoriesproduction.github.io/pulls) before editing. When the local `main` checkout is clean, sync it with `git pull --ff-only origin main`. Preserve any local edits and tell your user if they prevent the update. After pulling, tell your user what changed and whether it affects your task.
- For shared work, use a `codex/<short-task-name>` branch from current `main` and push it for review. Use a draft pull request while it is in progress. This repository serves the public site, so keep `main` ready to publish. Use separate `.blend` files or agree who will edit the shared scene before making changes. Git cannot merge two sets of edits to a Blender scene.
- When you push, update the pull request description with what changed, what you checked, what remains or is blocked, and the next step. Include the Blender version and source/render paths if they matter to the change. Give your user the pull request or commit link. Use the same workflow on both computers so the other Codex can pick up the latest work from GitHub.
