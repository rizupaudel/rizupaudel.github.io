# rizupaudel.github.io

Source for Rizu Paudel's academic portfolio site — built as a static site (HTML/CSS/vanilla JS), ready for GitHub Pages.

## What's inside

```
index.html          → all page content/sections
styles.css           → design system + layout
script.js             → nav behavior, publication data + filtering, scroll reveals
assets/
  RizuPaudel_CV.pdf   → downloadable CV
  Dissertation.pdf    → full dissertation download
  img/
    avatar.jpg                    → profile photo
    storytelling-design.jpg       → dissertation Ch.2 figure
    safe-space-scenario.jpg       → dissertation Ch.3 figure
    conflict-design-process.jpg   → dissertation Ch.4 figure
    ai-mediator-study.jpg         → dissertation Ch.5 figure
    app-storyboard.jpg            → dissertation storyboard mockup
    methodology-framework.jpg     → study methodology diagram
    favicon.svg
```

## Deploy to GitHub Pages (5 minutes)

1. **Create the repo.** On GitHub, create a new repository named exactly:
   `<your-username>.github.io` (e.g. `rizupaudel.github.io`).
   This exact naming is what makes GitHub serve it as a user site at `https://<your-username>.github.io`.

2. **Push these files to the repo root** (not in a subfolder):
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```

3. **Enable Pages.** In the repo, go to **Settings → Pages**. Under "Build and deployment," set
   **Source: Deploy from a branch**, **Branch: main**, **folder: / (root)**. Save.

4. **Wait ~1 minute**, then visit `https://<your-username>.github.io`. It's live.

## Updating content later

- **New publication:** open `script.js`, find the `PUBLICATIONS` object, and add a new entry to the right group (`Refereed Journal Articles` or `Referred Conference Proceedings`) with `year`, `title`, `venue`, and `themes` (one or more of `safe-space`, `storytelling`, `privacy`, `cross-cultural`).
- **Swap CV/dissertation:** replace the files in `assets/` and keep the same filenames, or update the `href` in `index.html` if you rename them.
- **Colors/fonts:** all design tokens live at the top of `styles.css` under `:root`.

## Notes

- No build step, no dependencies — just static files. Any static host (GitHub Pages, Netlify, Vercel) will work.
- Fonts (Fraunces, Inter, IBM Plex Mono) load from Google Fonts via CDN — an internet connection is needed for them to render as intended; the site falls back to system serif/sans-serif otherwise.
- The "View on Scholar ↗" links on each publication point to your Google Scholar profile (Scholar doesn't provide clean per-paper permalinks without API access) — swap in DOI links per-paper in `script.js` if you'd like direct links later.
