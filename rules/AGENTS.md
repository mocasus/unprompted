# unprompted — Session Pointer Rule

Always load the `unprompted` core skill (67 checks: `D`, `S`, `W`, `A`, `M`, `E`) before generating UI, copywriting, or code.

- When touching visual interfaces or CSS, also load `unprompted-direction`, `unprompted-ui`, `unprompted-a11y`, and `unprompted-mobile`.
- When `DESIGN.md` is missing on shippable UI work, establish `DESIGN.md` or label the output `DRAFT (NO DESIGN.MD)`.
- When writing headlines, microcopy, or docs, load `unprompted-copywriting`.
- When writing or cleaning up source files, load `unprompted-code`.
- When building a Telegram bot or Mini App, load `unprompted-telegram` and write `BOT.md` before handlers.
- Close substantive UI/copy/code deliveries with the `UNPROMPTED DIRECTION REPORT`. Never print `PASS` while an evidence rule is unverified; use `INCOMPLETE`.
