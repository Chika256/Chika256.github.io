# Chika Edaki: portfolio

[![CI](https://github.com/Chika256/Chika256.github.io/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Chika256/Chika256.github.io/actions/workflows/ci.yml)
[![Deploy](https://github.com/Chika256/Chika256.github.io/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/Chika256/Chika256.github.io/actions/workflows/deploy.yml)

The source for **[chika256.github.io](https://chika256.github.io)**: a static site with typed content, no UI framework in the browser, and Lighthouse checks in CI.

**[Live site](https://chika256.github.io)** · **[CV (PDF)](https://chika256.github.io/cv.pdf)** · **[LinkedIn](https://www.linkedin.com/in/chika-edaki-5672b3226/)**

<a href="https://chika256.github.io">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/home-dark.webp">
    <img src="docs/home-light.webp" alt="The portfolio home page, with Chika's name, links and photo.">
  </picture>
</a>

## Projects on the site

| Case study | What it is | Built with |
| --- | --- | --- |
| [CV Tailor](https://chika256.github.io/projects/cv-tailor/) ([code](https://github.com/Chika256/CV-Tailor)) | Tailors a Word CV to a job listing without letting an LLM invent experience | Python, JavaScript, SQLite |
| [Fraud Detection](https://chika256.github.io/projects/fraud-detection/) | Flags suspicious payments in real time and explains why | Python, XGBoost, SHAP, Flask, React |
| [FFsmart](https://chika256.github.io/projects/ffsmart/) | Fridge inventory and food safety for commercial kitchens | React, Node.js, Express, SQLite |
| [CycleNest](https://chika256.github.io/projects/cyclenest/) | Service-oriented backend for peer-to-peer rentals | Java 17, MongoDB, Docker |
| [Mesh Training](https://chika256.github.io/projects/mesh-training/) | Recommends VR hardware packages, built with a client | JavaScript, Tailwind CSS, model-viewer |
| [Savezy](https://chika256.github.io/projects/savezy/) | Personal-finance app from a hackathon team of 4 | Flask, Flutter, AWS EC2 |
| [Library Card Form](https://chika256.github.io/projects/library-card-bdd/) ([code](https://github.com/Chika256/library-card-bdd)) | GOV.UK-style form built test-first, with plain English scenarios run in three browsers | Playwright, Cucumber, TypeScript, Node.js |
| [NHS Waiting Times](https://chika256.github.io/projects/nhs-waiting-times/) ([code](https://github.com/Chika256/NHS-waiting-times-dashboard), [demo](https://nhs-waiting-times-dashboard-chika.streamlit.app/)) | Three years of NHS waiting time data, cleaned and checked against official figures | Python, SQL, DuckDB, Streamlit, Power BI |
| [Graduate Tech Jobs](https://chika256.github.io/projects/graduate-jobs-analysis/) ([code](https://github.com/Chika256/graduate-tech-jobs-analysis), [demo](https://graduate-tech-jobs-analysis-chika.streamlit.app/)) | What entry-level tech adverts really offer, and how many are not jobs at all | Python, SQL, DuckDB, Reed API, Streamlit |
| [Ambulance Equity Explorer](https://chika256.github.io/projects/ambulance-equity-explorer/) ([code](https://github.com/Chika256/ambulance-equity-explorer), [demo](https://ambulance-equity-explorer-chika.streamlit.app/)) | How England's 11 ambulance services compare, beside the ethnic mix, deprivation and rurality of their areas | Python, SQL, DuckDB, GeoPandas, Streamlit, Power BI |
| [Sickle Cell Emergency Care](https://chika256.github.io/projects/sickle-cell-emergency-care/) ([code](https://github.com/Chika256/sickle-cell-emergency-care), [demo](https://chika256.github.io/sickle-cell-emergency-care/)) | How hospital admissions for sickle cell disorder in England have changed, and how often pain relief comes on time | Python, SQL, DuckDB, Observable Plot |

## Measured results

Lighthouse 13.9, mobile profile, one local run per page on 24 December 2026:

| | Home | Six case studies |
| --- | --- | --- |
| Performance | 99 | 100 |
| Accessibility, best practices, SEO | 100 | 100 |
| Largest Contentful Paint | 1.1 s | 0.8 to 1.1 s |
| Cumulative Layout Shift | 0 | 0 |
| Page weight, excluding demo video | 146 KB | 63 to 92 KB |

The home page loads no external JavaScript files. Its inline scripts total under 1 KB.

## How it works

```mermaid
flowchart LR
  MD["Markdown case studies"] --> Schema{"Zod schema"}
  Schema -- invalid --> Fail["Build fails"]
  Schema -- valid --> Astro["Astro build"]
  Data["Typed data files"] --> Astro
  Images["Source images"] --> Astro
  Astro --> HTML["Static HTML, inlined CSS, WebP images"]
  HTML --> Pages["GitHub Pages"]
```

**Stack:** Astro 7, TypeScript (strict), Tailwind CSS 4, GitHub Actions, GitHub Pages.

### Design decisions

| Decision | Why | Trade-off |
| --- | --- | --- |
| **Static HTML with small scripts**, no React or Vue | The pages are for reading. Only the theme toggle, email link and walkthrough player need JavaScript. | Richer interaction would need more hand-written code. |
| **[Schema-checked content](src/content.config.ts)** | A missing field or image stops the build. So does a repo link on a project marked private. | Each new kind of field needs a schema change. |
| **Inlined CSS and a preloaded font** | The first paint does not wait for a separate stylesheet. | CSS is sent again with each page instead of being cached. |
| **[Animation on request](src/components/Walkthrough.astro)** | The 930 KB CV Tailor walkthrough downloads only when someone presses play. | Visitors have to choose to see it. |
| **[Theme set before first paint](src/layouts/Base.astro)** | A saved light or dark choice applies without a flash. Otherwise CSS follows the system setting. | One small script has to block rendering. |
| **[Email decoded in the browser](src/components/EmailLink.astro)** | Simple scrapers do not find a plain-text address in the HTML. | It needs JavaScript, so there is a `<noscript>` message. It will not stop a determined scraper. |

### Accessibility

The site has a skip link, visible keyboard focus, semantic landmarks, reduced-motion support and buttons at least 44 px high. Architecture diagrams are ordered HTML lists, so screen readers can read them as steps.

## Quality checks

[CI](.github/workflows/ci.yml) runs on every push and pull request:

| Step | Command | Fails when |
| --- | --- | --- |
| Types and content | `npm run check` | TypeScript, Astro or frontmatter has errors |
| Build | `npm run build` | Any page cannot be generated |
| Links | `npm run links` | An internal link is broken |
| Lighthouse | `npm run lighthouse` | The median of three runs drops below 95 in any of the four categories on the home page or two case studies |

[Deployment](.github/workflows/deploy.yml) runs on every push to `main`, using GitHub's short-lived OIDC token, so there are no deploy secrets to store.

**Known limits:** deployment runs alongside CI and does not wait for it, so a failed link or Lighthouse check does not block a release. External links are not checked, and there are no browser interaction tests.

## Run it locally

Needs Node.js 22.23.4 or newer. CI uses Node 24.

```bash
git clone https://github.com/Chika256/Chika256.github.io.git
cd Chika256.github.io
npm ci
npm run dev       # http://localhost:4321
```

Run `npm run build` before `npm run preview`, `npm run links` or `npm run lighthouse`, which all use the built site.

## Project structure

```text
src/
  content.config.ts   Schema for project content
  content/projects/   One Markdown file per case study
  data/               Experience, skills and links
  components/         Cards, links, theme toggle, walkthrough
  layouts/            Page shell, metadata and navigation
  pages/              Home, case study template and 404
  styles/             Theme colours and shared styles
public/               CV, demo videos and other static files
.github/workflows/    CI and deployment
```

<details>
<summary><strong>Adding a project</strong></summary>

1. Put an image in `src/assets/projects/`. Around 1600 x 900 works well; Astro makes the smaller WebP versions.
2. Create `src/content/projects/my-project.md`. The filename becomes the URL, `/projects/my-project/`.
3. Fill in the frontmatter:

```yaml
---
title: My project
summary: One sentence for the card and search results.
stack: [Python, React]
highlight: The headline result
image: ../../assets/projects/my-project.png
imageAlt: What the image shows.
privateCode: false # true hides the GitHub button and cannot be used with repo
featured: false    # true uses the large card
order: 7           # position in the list
# Optional:
label: Client project
repo: https://github.com/Chika256/my-project
devpost: https://devpost.com/software/my-project
demo: https://example.com
video: /videos/my-project.mp4 # file goes in public/videos
walkthrough: ../../assets/projects/my-project.webp # animated image
---
```

4. Write the case study below it: Problem, What I built, Architecture, Hardest part, Results, What I would do next.

For an architecture diagram, use a list with the `flow` class:

```html
<ol class="flow">
<li><strong>Browser</strong> Sends the request.</li>
<li><strong>API</strong> Handles it.</li>
</ol>
```

</details>
