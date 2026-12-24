# tanyarabushka.com

The personal site of Tanya Rabushka. One plain HTML page: nothing to build, no cookies, no trackers, nothing loaded from other servers.

- `docs/` is what GitHub Pages serves. The page is `docs/index.html`; `docs/CNAME` holds the address.
- `tools/images.js` draws the icons and the link preview: `~/.bun/bin/bun tools/images.js`.
- Look at it: `cd docs && python3 -m http.server 8794 --bind 127.0.0.1`, then http://127.0.0.1:8794

A push to `main` publishes.
