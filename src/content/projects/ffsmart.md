---
title: FFsmart
summary: A full-stack smart fridge inventory and food-safety platform for commercial kitchens.
stack: [React, Node.js, Express, Sequelize, SQLite, JWT, bcrypt, node-cron, PDFKit, Jest, Supertest]
highlight: Role-based workflows for stock, delivery checks and supplier reorders
video: /videos/ffsmart-demo.mp4
privateCode: true
image: ../../assets/projects/ffsmart.jpg
imageAlt: The FFsmart delivery dashboard, with a rear door control and a form for adding delivered items.
featured: true
order: 3
# TODO(Chika): add "Hardest part" and "What I would do next".
---

## Problem

Commercial kitchens need to know what is in the fridge, what is about to expire and what to reorder. Different people handle each part, so each needs their own view and permissions.

## What I built

A full-stack platform with role-based workflows for stock, delivery checks and supplier reorder requests.

- JWT authentication, with passwords hashed by bcrypt and routes protected by role.
- Express middleware for errors, CORS and rate limiting.
- Scheduled node-cron jobs that monitor expiry dates and low stock.
- PDF and CSV exports.

## Architecture

<ol class="flow">
<li><strong>React frontend</strong> Shows the workflow for the signed-in user's role.</li>
<li><strong>Express API</strong> Applies JWT checks, role checks, rate limiting and error handling.</li>
<li><strong>Sequelize and SQLite</strong> Store the platform's data.</li>
<li><strong>Scheduled jobs and exports</strong> node-cron monitors stock, and PDFKit creates the PDFs.</li>
</ol>

## Results

Backend units and API integrations are covered by Jest and Supertest tests, which run on an in-memory SQLite database.
