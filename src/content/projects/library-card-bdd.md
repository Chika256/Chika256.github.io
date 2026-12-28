---
title: "Library Card Form, Tested with BDD"
summary: "A GOV.UK-style form built test-first: user stories become plain English scenarios, which run in three browsers on every push."
stack: ["Playwright", "Cucumber (Gherkin)", "TypeScript", "JavaScript", "Node.js", "axe-core", "GitHub Actions"]
highlight: "Every scenario was passing when exploratory testing found three real defects, each then fixed with a failing test first"
repo: "https://github.com/Chika256/library-card-bdd"
privateCode: false
image: "../../assets/projects/library-card-bdd.png"
imageAlt: "The library card form after a failed submit: a red box headed There is a problem links to three errors, and each field below shows its own message."
featured: false
order: 7
category: "software"
---

## Problem

A form can pass every test and still turn away the people it is for. The aim was to practise the QA work around
the code: agreeing what is needed, testing at more than one level, and handling defects properly.

## What I built

A one-page form with name, email, postcode and date of birth, and an age limit of 16. It was planned as two
short sprints with user stories, a design review, a test strategy and a table linking each requirement to its
tests.

## Architecture

<ol class="flow">
  <li><strong>User stories</strong> GitHub issues with Given/When/Then acceptance criteria</li>
  <li><strong>Feature files</strong> 23 scenarios in plain English, tagged with their story</li>
  <li><strong>playwright-bdd</strong> Turns the scenarios into Playwright tests</li>
  <li><strong>Three browsers</strong> Chromium, Firefox and WebKit, with axe-core accessibility checks</li>
  <li><strong>Unit tests</strong> 71 checks on the validation rules, using Node's own test runner</li>
  <li><strong>GitHub Actions</strong> Runs every level on each push and pull request</li>
</ol>

## Hardest part

Knowing when passing tests are not enough. All the scenarios were green, but an exploratory session with
unusual input showed that a real postcode was refused if it had two spaces in it. The message told people their
own postcode was not real. The scenarios matched the requirements, and the requirements had missed it.

## Results

- **Three defects found and fixed.** Each has an issue, a failing test, and a pull request merged after CI passed.
- **23 scenarios pass in each of three browsers,** along with 71 unit tests.
- **The date of birth check was written test-first,** and the commit history shows the failing scenarios before the code.
- **No accessibility failures found by axe-core** on the form, error and confirmation pages. It has not yet been
  tested with a screen reader, which automated checks cannot replace.

## What I would do next

Test with a screen reader and with people who use one. Repeat every check on a server, and add contract tests
for the API between the two.
