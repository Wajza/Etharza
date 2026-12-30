# Etharza Portfolio

## Editing the site

The site's content lives in the `content/` folder and is edited with
[Pages CMS](https://pagescms.org), a free editor that saves straight to this
GitHub repository:

1. Open <https://app.pagescms.org> and sign in with GitHub.
2. Choose this repository.
3. Open the tab for the section of the page you want to change (they are
   numbered in page order), edit, then press **Save**.

Each save is a commit to GitHub. GitHub Pages then republishes the site, and
the change is live for every visitor after about a minute. Images you upload
in Pages CMS are stored in the `images/` folder, and the uploaded Showreel
video in the `videos/` folder.

The editing forms are defined in `.pages.yml`.

## Publishing with GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**,
   choose the `main` branch and the `/ (root)` folder, and save.

The site address appears on the same page after the first deploy.

## Run locally

From the repository folder, start Python's built-in static web server:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>. Stop the server with `Ctrl+C`. Opening
`index.html` directly from disk does not work, because the page loads its
content files over HTTP.

The page loads Tailwind CSS, Three.js, and fonts from CDNs, so an internet
connection is needed for those resources.

## Source layout

- `content/sections/` holds the site content, one file per section of the page,
  each with its Arabic and English texts:
  - `menu.json`: the top menu.
  - `hero.json`: the top of the page, the availability switch, and the numbers.
  - `showreel.json`: the Showreel heading and its video (an uploaded file or a link).
  - `credentials.json`: the credentials strip under the Showreel.
  - `portfolio-filters.json`: the portfolio filter buttons (after "All").
  - `portfolio.json`: the portfolio heading and the projects.
  - `before-after.json`: the before/after heading and slides.
  - `lab.json`: the 3D lab heading and its 3D models (title and model link).
  - `skills.json`: the skills heading and the tools in the moving ribbon (tick a tool's certificate for a red dot).
  - `contact.json`: the contact heading and the contact links (platform + link, in order).
- `images/` holds images uploaded through Pages CMS, plus the Fab logo (`fab.svg`).
- `videos/` holds the Showreel video uploaded through Pages CMS.
- `index.html` contains the page structure and external library setup.
- `styles.css` contains the site's styling.
- `js/` holds the site's behavior, one file per part. `index.html` loads them in this order:
  - `ez-logo-data.js`: the EZ logo 3D model (OBJ text).
  - `core.js`: content loading, the labels in both languages, icons, toast and clipboard helpers.
  - `hero-3d.js`: the spinning 3D logo, its lighting panel and buttons.
  - `hero.js`: the outlined hero name, the hero numbers and the availability badge.
  - `effects.js`: cursor sparks, the moving background grid, the tools ribbon and scroll-in reveal.
  - `portfolio.js`: filters, project cards and the project window.
  - `lab.js`: the 3D Lab viewer and its previous / next arrows.
  - `skills.js`: the tools ribbon.
  - `before-after.js`: the Before & After slide wheel and compare slider.
  - `showreel.js`: the Showreel video and its controls.
  - `contact.js`: the contact icons and the email copy.
  - `app.js`: starts everything and handles the language switch and header.
- When `styles.css` or any `js/` file changes, bump the `?v=` value on its link in `index.html`
  (it is the same on every link) so browsers fetch the new file.
- `favicon.svg` is the site icon. `favicon-32.png` and `apple-touch-icon.png`
  are PNG versions generated from it for older browsers and iPhone home screens.
