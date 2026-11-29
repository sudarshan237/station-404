# Station 40.4 — The Last Transmission

A no-build static website created for haX.baby 404 Hackathon, Transmission #002.

## The story

**World: Haunted.** A visitor follows a broken URL and discovers the abandoned control room of Station 40.4. The missing destination becomes a radio frequency. By tuning the receiver to **40.4 MHz**, the visitor recovers the operator's final message and a route back to the archive. The lost destination represents a connection that has gone quiet, not a dead end.

## Stack

- HTML5, CSS3 and vanilla JavaScript
- No framework, package manager, backend, database, analytics or runtime dependency
- Native SVG/CSS visual elements; no third-party image or audio assets

## Run locally

1. Clone or download this repository.
2. Open `index.html` in a browser to inspect the archive homepage.
3. For a real HTTP 404 test, deploy to a static host that serves root `404.html` with status 404. Opening an HTML file directly does not test HTTP status codes.

## Deploy free on Netlify

1. Sign in at [Netlify](https://app.netlify.com/).
2. Choose **Add new project** (or **Add new site**) → **Import an existing project**.
3. Choose **GitHub**, authorise Netlify if asked, and select `sudarshan237/station-404`.
4. Set the production branch to `main`.
5. Leave **Build command** empty. Set **Publish directory** to `.` (a single dot, meaning the repository root).
6. Click **Deploy** and wait for the deploy to finish. Netlify will give you a public `*.netlify.app` URL.
7. Do not add a catch-all rewrite to `/index.html`; that would turn missing pages into HTTP 200 responses.

Netlify recognises a root-level `404.html` and serves it for unresolved paths with an HTTP 404 response.

## Verify the live deployment (Windows PowerShell)

Replace `YOUR-SITE.netlify.app` with the actual deployed hostname:

```powershell
curl.exe -I https://YOUR-SITE.netlify.app/
curl.exe -I https://YOUR-SITE.netlify.app/styles.css
curl.exe -I https://YOUR-SITE.netlify.app/script.js
curl.exe -I https://YOUR-SITE.netlify.app/this-does-not-exist
curl.exe -I https://YOUR-SITE.netlify.app/deep/lost/page
```

Expected: homepage and assets return **200**; both invented paths return **404** and show the custom receiver page. A redirect to a separate error URL or a 200 response for a missing route does not satisfy the requirement.

## Accessibility and interaction

- Native range input and button are keyboard-operable.
- Slider has an accessible label; signal status updates are announced.
- Visible focus indicators are provided.
- Reduced-motion preferences are respected.
- No autoplay or audio.
- The Home escape link is visible on the error page and works in a fresh tab.
- Requested path is inserted with `textContent`, not interpreted as HTML.

## AI disclosure and credits

**AI assistance:** ChatGPT was used to brainstorm the Haunted-world concept, generate and refine HTML/CSS/JavaScript, and prepare the README and QA checklist. The participant should review, run, test, and deploy the implementation and accurately describe any further AI assistance used.

**Assets:** No third-party images, illustrations, icons or audio are used. The receiver waveform and visual effects are authored in HTML/SVG/CSS. Google Fonts are loaded from Google Fonts: DM Sans, DM Mono and Space Grotesk. Credit the font families and their open-source licences if retaining the import; remove the first `@import` line to use system fallbacks only.

## Sprint integrity

Keep the repository public and retain the actual commit history. Do not claim tests or deployment checks have passed until you have run them against the public URL.
