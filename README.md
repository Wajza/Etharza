# Etharza Portfolio

## Editing the site

The site's content lives in the `content/` folder and is edited with
[Pages CMS](https://pagescms.org), a free editor that saves straight to this
GitHub repository:

1. Open <https://app.pagescms.org> and sign in with GitHub.
2. Choose this repository.
3. Edit **Projects**, **Texts**, or **Contact, Showreel & Before/After**, then
   press **Save**.

Each save is a commit to GitHub. GitHub Pages then republishes the site, and
the change is live for every visitor after about a minute. Images you upload
in Pages CMS are stored in the `images/` folder.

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

- `content/projects.json` holds the portfolio projects.
- `content/texts.json` holds the Arabic and English site texts.
- `content/site.json` holds the contact links, showreel link, and before/after slides.
- `images/` holds images uploaded through Pages CMS.
- `index.html` contains the page structure and external library setup.
- `styles.css` contains the site's styling.
- `js/app.js` loads the content and contains the site's behavior, including
  the 3D logo and the labels for the site's controls.
- `favicon.svg` is the site icon. `favicon-32.png` and `apple-touch-icon.png`
  are PNG versions generated from it for older browsers and iPhone home screens.
