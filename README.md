# Claude Code Theme

A GitHub-style theme for the Claude desktop app, packaged as a Claude Code plugin.

| Plugin | What it does |
| --- | --- |
| `github-theme` | GitHub light and dark colors, a faint 16px grid background with light pulses travelling along the lines, and a slow dark-navy aurora. Dark page `#000000`-ish surfaces, brighter accent `#58a6ff`. |

## Install

```bash
claude plugin marketplace add vaibhavgupta5/Claude-Code-Theme
claude plugin install github-theme@claude-code-theme
```

Restart Claude, or start a new chat, to load them.

## Notes

- The theme only controls colors and the animated background. The API has no setting for corner radius, border width, or the terminal panel color.
- Panels and the input box are solid colors, so the grid does not show through them.
- Tune the look in `github-theme/hooks/register.tsx` (colors in `makeColors`, grid in `SCENE`).

See [PROMPT.md](PROMPT.md) for the prompts that produced this.
