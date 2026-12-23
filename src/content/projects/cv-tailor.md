---
title: CV Tailor
summary: A Chrome/Edge extension and Python companion that tailors a Word CV to the open job listing, without letting an LLM invent experience.
stack: [Python, JavaScript, SQLite, OpenCode LLM agents, GitHub Actions]
highlight: 75 automated tests, strict mypy, and CI on Linux, macOS and Windows
label: Open source
repo: https://github.com/Chika256/CV-Tailor
walkthrough: ../../assets/projects/cv-tailor-walkthrough.webp
privateCode: false
image: ../../assets/projects/cv-tailor.png
imageAlt: The CV Tailor popup beside a fictional job listing, with the Send current job button highlighted.
featured: true
order: 1
# TODO(Chika): confirm "Hardest part" (written from the repo's README) and add "What I would do next".
---

## Problem

CVs written by an LLM tend to fail in two ways: they make up experience, and they break the document's formatting. I wanted the speed of an LLM without either problem.

## What I built

A browser extension captures the job listing you have open and sends it to a small companion program on your own machine. LLM agents return a JSON plan of rewrites. Code then checks that plan and applies it to a copy of the CV.

- If the CV lacks evidence for a requirement, the tool asks a question instead of guessing.
- Every change is listed in a before and after report.
- Requirements the CV cannot support are reported, not claimed.

## Architecture

<ol class="flow">
<li><strong>Browser extension</strong> Captures the open job listing.</li>
<li><strong>Python companion</strong> Queues the job and records the master CV's SHA-256 hash.</li>
<li><strong>LLM agent</strong> Reads one input file and returns a JSON plan. It never touches the CV.</li>
<li><strong>Validation</strong> Checks for an exact text match, editable paragraphs only, and length caps.</li>
<li><strong>Tailored copy</strong> Applies the edits to a copy, then checks the layout and the master's hash.</li>
<li><strong>Change report</strong> Shows each edit and its reason in the extension.</li>
</ol>

The [interactive diagram](https://chika256.github.io/CV-Tailor/architecture.html) steps through each scenario with real payloads.

## Hardest part

Making the output trustworthy. The model's reply is treated as untrusted data: each replacement must quote the CV's current text exactly, and a plan that misquotes it is rejected before any file is written. The master CV's hash is checked after each stage to prove it has not changed.

## Results

- Released as open source: v0.1.0 under the MIT licence.
- 75 automated tests and strict mypy type checking.
- CI on Linux, macOS and Windows.
