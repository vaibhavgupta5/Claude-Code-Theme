# Prompts used

Paste these into Claude Code (with the plugin-authoring skill) to recreate or extend the setup.

## Theme

> Make a Claude theme that matches the GitHub palette (light and dark). Dark page background black, text slightly softened, accent `#58a6ff`. Square stronger borders off. Keep every surface the same color as the page, including the input panel.

## Background

> Add a subtle 16px grid to the background, very faint. Animate it: light pulses that shine along some grid lines (use SVG `<animate>` elements, not CSS, since CSS animations did not run). Add a slow aurora gradient behind it in dark navy tones close to the page color, and keep the grid fainter than the aurora.

## Limits worth knowing

- Themes only take colors, a backdrop and a light/dark override. No border width, no corner radius.
- Mods installed during a session only load in that session. Install them as plugins (a local marketplace) to load everywhere.
