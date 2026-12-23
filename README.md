# Meridian & Vale — Business Advisory Website

An original, AI-assisted freelance portfolio concept for a fictional consultancy. No actual client, business, claims or services are represented. The architectural illustration is AI-generated.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8765` in this directory and visit http://localhost:8765. Vanilla HTML, CSS and JavaScript; no API keys, external dependencies or build step. Keep atrium.webp with the source files.

## Working features
- Responsive mobile navigation, skip link, visible keyboard focus and reduced-motion support.
- Three service cards that select the matching project-planner option.
- Indicative INR calculator: service base price × selected scope.
- Accessible FAQ disclosure controls.
- Validated local project-brief generator. It creates a downloadable UTF-8 text file. No email sent, server request or remote personal data storage. Changing the form or estimate invalidates the old download.

## Customize
Edit index.html for copy, style.css for the design, app.js for sample prices, and atrium.webp for the hero image. For a real business, replace all fictional content, implement a secure inquiry backend and add appropriate privacy disclosures.

## Deploy
Create a public GitHub repository. Upload index.html, style.css, app.js, atrium.webp and README.md at the root. Settings > Pages > Deploy from a branch, main / root. Verify the resulting URL.

## Tests
Run `node --check app.js` and `node test.js`. Browser smoke-test script: `python test.py` with Python Playwright and Chromium installed, local server running and optional CHROMIUM_PATH set. See TEST-RESULTS.txt for actual results.
