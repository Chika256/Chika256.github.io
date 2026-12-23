---
title: Savezy
summary: A personal-finance app for tracking spending, built in an Agile team of 4 at Hacknotts.
stack: [Flask, Flutter, JWT, Docker, GitHub Actions, AWS EC2]
highlight: Backend deployed to AWS EC2 through a working CI/CD pipeline
label: Hackathon, Oct 2025
devpost: https://devpost.com/software/savezy
privateCode: false
image: ../../assets/projects/savezy.png
imageAlt: "Two Savezy app screens: the expenses tab and the add expense form."
featured: false
order: 6
---

## Problem

We wanted to help people improve their spending habits by making it easier to track what they spend.

## What we built

An iOS app made with Flutter, backed by a Flask REST API with Google sign-in and JWT authentication. The API is deployed with Docker and GitHub Actions to AWS EC2, and its endpoints have automated tests.

## Architecture

<ol class="flow">
<li><strong>Flutter app</strong> Runs on iOS.</li>
<li><strong>Google sign-in and JWT</strong> Authenticate the user.</li>
<li><strong>Flask REST API</strong> Manages expenses, cards and spending categories.</li>
<li><strong>Docker on AWS EC2</strong> Runs the API, deployed by GitHub Actions.</li>
</ol>

## Hardest part

Connecting the app to the API. We had not agreed a standard way to describe our endpoints, which made linking the two harder, and we hit merge conflicts when people worked on the same feature. It taught us to set clearer goals at the start.

## Results

By the end of the hackathon we had a partly working interface, sign-in that supported two clients, and a CI/CD pipeline for the backend.

## What we would do next

- Make the system more stable.
- Automate expense tracking, for example through open banking APIs.
- Fully integrate AI features for real-time analytics.
