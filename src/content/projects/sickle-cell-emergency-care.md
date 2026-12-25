---
title: "Sickle Cell Emergency Care"
summary: "A short data story on how hospital admissions for sickle cell disorder in England have changed, and how often people get pain relief on time."
stack: ["Python", "SQL", "DuckDB", "Observable Plot", "pytest", "GitHub Actions"]
highlight: "Read 28 hospital reviews and found that in 16 of 31 checks, half of patients or fewer got pain relief within 30 minutes"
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
compares the trend with all patients and with cystic fibrosis, and says plainly what the data cannot show.

No national figure shows how often people get pain relief on time. So I collected 31 results from 28 published
hospital reviews, and linked each one to its page.

## Architecture

<ol class="flow">
  <li><strong>NHS England files</strong> 14 yearly Excel tables, and open data to check them</li>
  <li><strong>Python</strong> Gives every year the same column names</li>
  <li><strong>DuckDB and SQL</strong> Work out trends, indexes and shares</li>
  <li><strong>Hospital reviews</strong> 31 results read by hand, then checked against the original reports by a script</li>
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

- **Many hospitals miss the 30-minute standard.** In 16 of 31 checks, half of patients or fewer got pain relief in
  time. Only 4 were above three-quarters.
- **Admissions rose 109%,** from 18,972 in 2012-13 to 39,705 in 2025-26. Planned care made up 81% of the rise.
- **Emergency admissions rose 35%,** against 23% for all patients. They are at their highest in 14 years.
- **72% of crisis care was for people under 40,** against 28% for all patients.
- Admissions are hospital stays, not people, and part of the rise may be better recording. The pain relief checks
  are small and local, so I do not rank or average them.

## What I would do next

Ask ambulance services for response times and pain relief on sickle cell calls, which I could not find published.
Ask people with sickle cell disorder and ambulance staff what the story leaves out.
