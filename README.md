# Dialog Focus Return

**A confirmation dialog closes and its opener is gone. Where does the next Enter key go?**

Dialog Focus Return is a skill for Codex and Claude Code. It helps agents reproduce focus loss after a modal action changes the page, pick a return target that fits the workflow, and verify the next keyboard action.

## Install

[Download the skill ZIP](https://github.com/4onv/dialog-focus-return/releases/latest). Extract it and copy the entire `dialog-focus-return/` folder into your project's skills directory.

| Agent | Directory | Invoke |
| --- | --- | --- |
| Codex | `.agents/skills/` | `$dialog-focus-return` |
| Claude Code | `.claude/skills/` | `/dialog-focus-return` |

Keep `SKILL.md` and `references/` together. Example request: “Focus disappears after confirming the removal of a row. Reproduce it with the keyboard, fix the focus return, and verify Cancel and the empty-list case.” [Codex skills docs](https://learn.chatgpt.com/docs/build-skills) · [Claude Code skills docs](https://code.claude.com/docs/en/skills)

## Run the demo

From a clone with Node.js 22 or newer:

```sh
npm ci
npx playwright install chromium
npm run demo
npm test
```

On Linux, use `npx playwright install --with-deps chromium` if the browser libraries are missing. Run `npm run demo -- --json` for the measured sequence.

| Path in the synthetic list | Expected focus |
| --- | --- |
| Cancel or Escape | Original opener |
| Remove the middle row | Next row's remove button |
| Remove the last row when others remain | Previous row's remove button |
| Remove the only row | Add record button |

In the broken example, removing the middle row leaves focus on the document body. In the corrected example, pressing Enter immediately opens the next row's dialog. All records are synthetic. The tests observe DOM focus and keyboard continuation in Chromium. Screen-reader behavior, additional browser engines, and live model performance are outside the verified scope. [Focus regression recipe](skills/dialog-focus-return/references/focus-cases.md) · [November 28 research](docs/research-2026-11-28.md)

MIT licensed.
