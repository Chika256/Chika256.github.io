---
title: "Sickle Cell Emergency Care"
summary: "A five-minute data story on how hospital admissions for sickle cell disorder in England have changed, and what the care standard says."
stack: ["Python", "SQL", "DuckDB", "Observable Plot", "pytest", "GitHub Actions"]
highlight: "Hospital admissions for sickle cell disorder in England rose 109% from 2012-13 to 2025-26, and emergency admissions rose 35%"
repo: "https://github.com/Chika256/sickle-cell-emergency-care"
demo: "https://chika256.github.io/sickle-cell-emergency-care/"
privateCode: false
image: "../../assets/projects/sickle-cell-emergency-care.png"
imageAlt: "The trend section of the story: a line chart where planned admissions triple and emergency admissions rise by a third, beside notes on how to read the rise."
featured: false
order: 14
category: "data"
---

## Problem

Sickle cell disorder mainly affects people of African and Caribbean heritage in the UK. A painful crisis is a
medical emergency, and hospitals should offer pain relief within 30 minutes. How has demand changed, and what
can public data say about the care people get?

## What I built

A pipeline that reads 14 years of NHS England files, and a one-page story written for a busy paramedic. It
compares the trend with all patients and with cystic fibrosis, sets it beside the NICE standard, and says
plainly what the data cannot show.

## Architecture

<ol class="flow">
  <li><strong>NHS England files</strong> 14 yearly Excel tables, and open data to check them</li>
  <li><strong>Python</strong> Gives every year the same column names</li>
  <li><strong>DuckDB and SQL</strong> Work out trends, indexes and shares</li>
  <li><strong>Tests</strong> Compare the results with the published totals</li>
  <li><strong>Static page</strong> Observable Plot charts, with every number filled in from the SQL</li>
</ol>

## Hardest part

A published study reported a 42% rise from 2013 to 2022. One of my date ranges also gave 42%, and it would have
been easy to call that a match. It was a coincidence: the closest range gives 58%. The study also counts
people who attend regularly for treatment, and NHS England's yearly tables leave them out.

Checking the totals also paid off. It showed that my reader was skipping codes with a footnote mark, and I
found four reversed column labels in one of NHS England's own files.

## Results

- **Admissions rose 109%,** from 18,972 in 2012-13 to 39,705 in 2025-26. Planned care made up 81% of the rise.
- **Emergency admissions rose 35%,** against 23% for all patients. They are at their highest in 14 years.
- **72% of crisis care was for people under 40,** against 28% for all patients.
- These are hospital stays, not people, and part of the rise may be better recording.

## What I would do next

Ask NHS England for counts of people and of regular attenders, to test how much of the rise is a change in
recording. Look for hospital audits that measure time to pain relief.
