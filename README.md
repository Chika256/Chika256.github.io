# Chika256.github.io

My portfolio site: https://chika256.github.io. Built with Astro, TypeScript and Tailwind CSS.

## Run it

Needs Node.js 22.23.4 or newer (Node 24 LTS is used in CI).

```bash
npm install
npm run dev       # http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `npm run check` | Type-checks the site and project files |
| `npm run build` | Builds to `dist/` |
| `npm run preview` | Serves the build |
| `npm run links` | Checks internal links in the build |
| `npm run lighthouse` | Runs Lighthouse on the build; every score must be 95 or more |

## Add a project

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

4. Write these sections below it: Problem, What I built, Architecture, Hardest part, Results, What I would do next.

For an architecture diagram, use a list with the `flow` class:

```html
<ol class="flow">
<li><strong>Browser</strong> Sends the request.</li>
<li><strong>API</strong> Handles it.</li>
</ol>
```

Experience, skills and links are in `src/data/`. Replace `public/cv.pdf` to update the CV.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`. In the repository settings, **Pages > Source** must be set to **GitHub Actions**.

`.github/workflows/ci.yml` runs every check above on each push and pull request.
