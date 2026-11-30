# Aritra Das — Portfolio

A responsive, project-led portfolio focused on robotics, computer vision, medical imaging, and explainable AI. Built with HTML, CSS, and vanilla JavaScript. No build step or dependencies required.

## Preview locally

From this folder, run:

```sh
python -m http.server 8080
```

Then visit `http://localhost:8080`. You can also open `index.html` directly; copying the email address works best on localhost or HTTPS.

## Publish to GitHub and Netlify

1. Create an empty GitHub repository, for example `portfolio`.
2. In a terminal in this folder, run the commands below, substituting your repository URL:

```sh
git init
git add .
git commit -m "Create professional portfolio"
git branch -M main
git remote add origin https://github.com/aritradas080/portfolio.git
git push -u origin main
```

3. In Netlify, import the GitHub repository as a new project. Leave the build command blank and set the publish directory to `.`. The included `netlify.toml` supplies the publish setting and security headers.
4. Deploy. Future pushes to `main` will trigger a new deployment when continuous deployment is enabled.

Alternatively, drag the folder containing `index.html`, `styles.css`, `script.js`, and `assets/` into Netlify’s manual deployment area. Exclude `.tools`, `.git`, and any temporary files from manual uploads.

To also host on GitHub Pages, open the repository’s Settings → Pages, select deployment from a branch, and choose `main` and `/ (root)`. All site assets use relative URLs so project-based GitHub Pages hosting is supported.

## Editing

- `index.html`: introductory copy, about section, contact details, metadata, and research spotlight.
- `styles.css`: colors, type, layouts, responsive breakpoints, and motion preferences.
- `script.js`: all nine project entries, all twelve publications, original schematic illustrations, filters, publication expansion, mobile navigation, and email copying.
- `assets/aritra-das-cv.pdf`: downloadable original CV.
- `assets/favicon.svg`: site icon.
- `assets/aritra-das-portrait.jpeg`: portrait displayed in the opening introduction (copied from `ARITRA.jpeg`).
- `404.html`: standalone error page.

The site uses Google Fonts with local system fallbacks. It does not use trackers, cookies, a backend, or an external JavaScript library. Email links open the visitor’s email application.

## Content and privacy

Content and outbound links were transcribed from the supplied CV and academic activity record. Project diagrams are conceptual artwork, not project screenshots or measured results. Publications retain the venue/year associations stated in the documents or DOI identifiers; conference years may differ from online publication dates. No unreported performance metrics are claimed.

The full CV is publicly downloadable, including the address and phone number present in the original document. Before publishing, replace it with a public-facing version if you prefer to omit those details. The website itself displays only city-level location and email. The academic activity PDF is not copied into the public folder; its publication links are listed on the site.
