# Prism Dock

Pilot a pair of linked satellites into the same northern dock before the thrusters run out.

## How to play

Land both moons on the gold rings at twelve o’clock. Pulse moves the outer moon one tick clockwise and the inner two. Flip moves the outer two clockwise and the inner one back.

Use the on-screen buttons or their number keys. Undo takes back one decision. Restart resets the current stage. Finish all three stages for the final scene and choose Replay to begin again.

## Credits and AI disclosure

OpenAI Codex generated the game concept, JavaScript model, interface, original SVG drawings, writing and tests for Ayush Ojha. The browser interface uses a shared in-house layout and history controls. The game runs silently without external requests, analytics or third-party game assets.



## Development

Made for [AI Game jam 2026](https://itch.io/jam/ai-game-jam-2026-yes-sir). Serve the project folder with `python -m http.server` and open the local address. Run `node --test rules.test.mjs` from this folder. The browser check in `test/flow_prism_dock.py` also covers touch, keyboard, undo, restart and replay.
