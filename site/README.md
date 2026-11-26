# TidyFormat website

A static site: no server, no installs for users. Python runs in the browser (Pyodide) and the Word file never leaves the user's device.

## Put it online (free, ~2 minutes)
- **Netlify Drop:** go to app.netlify.com/drop and drag this whole folder in. You get a public link.
- **GitHub Pages:** upload the folder contents to a repo, then Settings -> Pages -> deploy from the main branch.
- **Cloudflare Pages / Vercel:** also work, no build step needed.

## Try it on your own computer first
It must be served over http (opening index.html by double-click won't work):

    python -m http.server 8000      # then open http://localhost:8000

## Files
- `index.html`, `style.css`, `tokens.css`, `base.css`: the page and its design (Terrazzo theme); `worker.js` is the background worker that runs Python
- `assets/formatter.zip`: your formatter package + `web_api.py` (the bridge; the tkinter/CLI files are left out)
- `assets/python_docx-*.whl`: python-docx, bundled so nothing is downloaded from PyPI

To update the formatter later, rebuild `assets/formatter.zip` from your `portfolio_formatter/` folder (without `cli.py` and `ui.py`) plus `web_api.py`.
Needs internet on first visit (also for the Google Fonts) (Pyodide loads from jsDelivr, ~30 MB, then cached).
