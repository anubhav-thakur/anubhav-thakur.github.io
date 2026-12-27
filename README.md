# Anubhav Thakur | DevOps & Cloud Engineer

A static, dependency-free portfolio built for GitHub Pages.

## Preview locally

From the repository root, run `python -m http.server 4173` and open `http://localhost:4173`.

## Publish

Push to `main`, then set the repository's **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The workflow in `.github/workflows/pages.yml` publishes the static site; no build step or secrets are required.

## Personalize

- Set `fiverrProfileUrl` in `script.js` to the Fiverr profile URL.
- Update the work history, education, and certifications in `index.html` as they change.
- Add the supplied portrait as `portrait.webp` at the repository root, then replace the `AT` monogram inside `.about-portrait` with that image.
- Update the project concepts and proposed implementation notes in `script.js` as repositories become available. Replace the GitHub profile links in `index.html` with project-specific repository or demo links when they exist.
- Update the contact details, page metadata, and `favicon.svg` when needed.

Project entries are explicitly concepts until their implementations are published; no client work or results are implied.
