---
title: Mesh Training VR Deployment Configurator
summary: A client prototype that recommends VR hardware packages by sector, use case and budget.
stack: [HTML5, JavaScript, Tailwind CSS, JSON, Google model-viewer, GitHub Pages]
highlight: Built with Mesh Training Ltd through weekly client meetings
label: Client project
privateCode: true
image: ../../assets/projects/mesh-training.png
imageAlt: "Diagram: a customer's sector, use case and budget go through ranking to produce a VR package."
featured: false
order: 5
# TODO(Chika): add screenshots, "Hardest part" and "What I would do next".
---

## Problem

Choosing VR training hardware means matching devices to a sector, a use case and a budget. Mesh Training Ltd wanted a prototype that could guide that choice.

## What I built

I worked in a student team that met the client every week. The configurator recommends hardware packages and lets people look at the products before choosing.

- Ranking driven by JSON data.
- Live validation of storage capacity.
- 3D and AR product previews through Google model-viewer.

## Architecture

<ol class="flow">
<li><strong>Customer needs</strong> Sector, use case and budget.</li>
<li><strong>JSON-driven ranking</strong> Orders the hardware packages.</li>
<li><strong>Capacity validation</strong> Checks storage as choices change.</li>
<li><strong>Product preview</strong> Shows the hardware in 3D or AR.</li>
</ol>

## Results

The team delivered a working prototype, checked through user testing and frontend test-driven development.
