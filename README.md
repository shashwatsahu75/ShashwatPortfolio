# Shashwat Sahu — Personal Portfolio

A static personal portfolio website designed around **“The Engineer’s Field Notes”** visual concept—combining editorial typography, a fine archival grid, restrained cobalt accents, bespoke illustrative SVG schematics, and accessible interactions.

- **Intended GitHub Pages URL:** https://shashwatsahu75.github.io/ShashwatPortfolio/ *(available after pushing and enabling GitHub Pages in repository settings)*
- **Target Repository:** https://github.com/shashwatsahu75/ShashwatPortfolio

## Architecture Choice

Built strictly with **HTML5, CSS3, and Vanilla JavaScript**—with no React, Next.js, TypeScript, bundler, backend server, or external runtime dependencies.

This keeps the project fast, maintainable, easy to audit, and directly compatible with GitHub Pages project hosting under `/ShashwatPortfolio/` using relative asset paths (`css/styles.css`, `js/main.js`, `assets/favicon.svg`).

## Project Structure

```text
ShashwatPortfolio/
├── index.html                   # Single-page semantic portfolio & inline SVG schematics
├── 404.html                     # Self-contained 404 page linking back to /ShashwatPortfolio/
├── .nojekyll                    # Disables Jekyll processing on GitHub Pages
├── css/
│   └── styles.css               # Design tokens (light/dark), editorial grid, responsive styles
├── js/
│   └── main.js                  # Theme toggle, filters, modal dialog, copy-email, scroll spy
├── assets/
│   ├── favicon.svg              # Monogram favicon
│   └── og-image.svg             # Open Graph social preview graphic
├── .github/
│   └── workflows/
│       └── deploy.yml           # Official GitHub Pages Actions deployment workflow
└── README.md
```

## Features

- **Editorial Light & Dark Themes:** Warm archival off-white default theme with a subtle cobalt accent and a persisted dark drafting-table mode.
- **Interactive Identity Plate:** Initials-based `SS` monogram with interactive focus nodes (AI/ML applications, data-driven solutions, full-stack development) that can be replaced with a portrait image later.
- **Selected Work + Accessible Case-Study Dialog:** Four featured projects (`RailSamanvayAI`, `VarshaPurvanumanAI`, `OptiCrop`, `Alumni Nexus`) with domain filtering, illustrative SVG diagrams, keyboard-operable `<dialog>` modal, `Escape` closing, previous/next navigation, and focus restoration.
- **Recruiter-Friendly Content Layout:** Experience timeline, SRM AP & UTM education timeline, International Letter of Recommendation highlight, grouped technical skills (no progress bars), certifications, and achievements.
- **Contact Experience:** Direct `mailto:` action, one-click email copy with accessible live-region feedback, LinkedIn/GitHub links, and an optional collapsible phone detail.
- **Accessibility & Motion:** Skip link, semantic landmarks, logical heading hierarchy, visible keyboard focus, high contrast, mobile menu keyboard support, and full `prefers-reduced-motion` compliance.

## Run Locally

Because this is a pure static site, any local HTTP server works:

### Option 1 — Python (recommended)
```bash
python -m http.server 8000
```
Open `http://localhost:8000` in your browser.

### Option 2 — Node (`npx serve`)
```bash
npx serve .
```

### Option 3 — VS Code Live Server
Open the folder in VS Code and click **Go Live** on `index.html`.

## Deploy to GitHub Pages

This repository includes `.github/workflows/deploy.yml`, which uses official GitHub Pages Actions (`actions/checkout`, `actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`) with least-privilege permissions (`contents: read`, `pages: write`, `id-token: write`).

### 1. Push to GitHub
```bash
git add .
git commit -m "Build Shashwat Sahu portfolio website"
git push -u origin main
```

### 2. Enable GitHub Pages (one-time owner action)
1. Go to **https://github.com/shashwatsahu75/ShashwatPortfolio/settings/pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Wait for the **Deploy to GitHub Pages** workflow in the **Actions** tab to finish.
4. Once green, visit **https://shashwatsahu75.github.io/ShashwatPortfolio/**.

*(Alternatively, if you prefer branch-based Pages instead of Actions, choose **Deploy from a branch** → `main` / `/ (root)` in Settings.)*

## How to Update Content

- **Profile, Experience, Education, Skills, Certifications:** Edit the corresponding semantic sections in `index.html`.
- **Project Details & Future Links:**
  - Card summaries, tags, and SVG diagrams live in `index.html` under `#work`.
  - Detailed modal copy and highlights live in the `PROJECTS` array inside `js/main.js`.
  - Replace the `"Link coming soon"` spans in `index.html` and the status note in `#project-dialog` once verified repository or live demo URLs are available.
- **Portrait Photo:** Replace the SVG inside `.plate-visual` in `index.html` with `<img src="assets/profile.jpg" alt="Portrait of Shashwat Sahu" />` and add the image to `assets/`.
- **Resume PDF (optional):** Only add a resume download button after placing a real PDF file (e.g., `assets/Shashwat_Sahu_Resume.pdf`) in the repository.

## Browser & Verification Notes

- Verified locally via static server across responsive viewports (`360px`, `768px`, `1024px`, `1440px`).
- All asset paths are relative so the site works cleanly under both `/` (local) and `/ShashwatPortfolio/` (GitHub Pages).
- No tracking scripts, cookies, or secrets are used.
