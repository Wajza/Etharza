# Etharza Portfolio

## Run locally

From the repository folder, start Python's built-in static web server:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>. Stop the server with `Ctrl+C`.

The page loads Tailwind CSS, Three.js, PDF.js, and fonts from CDNs, so an
internet connection is needed for those resources. Portfolio edits and uploaded
assets are saved in the current browser.

## Source layout

- `index.html` contains the page structure and external library setup.
- `styles.css` contains the site's styling.
- `js/app.js` contains portfolio behavior, editing tools, and export logic.
- `favicon.svg` is the site icon. `favicon-32.png` and `apple-touch-icon.png`
  are PNG versions generated from it for older browsers and iPhone home screens.

The HTML export and publishing tools inline the CSS and application script to
keep generated portfolio files self-contained.
