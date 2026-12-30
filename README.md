# Prism Dock

Pilot a pair of linked satellites into the same northern dock before the thrusters run out.

[Open Prism Dock](https://winterlabs.srv1165436.hstgr.cloud/prism-dock/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/prism-dock/watch.html) · [Read the project notes](projects/prism-dock/README.md)

[![Prism Dock film poster](projects/prism-dock/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/prism-dock/watch.html)

Built for [AI Game jam 2026](https://itch.io/jam/ai-game-jam-2026-yes-sir). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/prism-dock/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/prism-dock/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py prism-dock
```

To test the hosted app and film playback, run `python test/flows.py prism-dock --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/prism-dock/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/ad5bc3c48e0d0347a659bdb07f3933bc47f9aaeb/projects/prism-dock/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/ad5bc3c48e0d0347a659bdb07f3933bc47f9aaeb/motion/prism-dock) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/prism-dock.mp4). The film’s SHA-256 digest is `231e1be811d1599d5d0377a4115e4237240b4248fd274afe8046bac4992f3b53`.
