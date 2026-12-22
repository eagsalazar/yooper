# CLAUDE.md

Yooper: loop sections of YouTube videos. Live at yooper.studio (GitHub Pages, see `CNAME`).

## Layout

- `index.html` — the entire app: HTML, CSS and JS in one file.
- `server.mjs` — local dev server only (YouTube blocks embeds on `file://`). Not deployed.
- `favicon.svg`, `CNAME`, `.github/ISSUE_TEMPLATE/`.

## Run

```sh
npm start              # http://localhost:8000
PORT=8001 NO_OPEN=1 npm start
```

No install step, no tests, no build. Check changes in the browser at desktop and phone widths.

## Constraints

- No build step, frameworks, or runtime dependencies. Plain HTML, CSS and JS.
- JS: no semicolons. CSS keeps its semicolons.
- No comments unless clearly beneficial to understand a tricky bit of code.
- Loop URLs (`?v=…&start=…&end=…&speed=…`) are shared and bookmarked. Keep old links working.
- Saved Yoops live in `localStorage`. Don't break or silently drop existing stored data; migrate if the shape changes.
- Keep changes small and focused.

## Working agreements

- Answer questions in words. Change code only when explicitly asked to.
- No AI or tool attribution anywhere: commits, PRs, comments, code.
