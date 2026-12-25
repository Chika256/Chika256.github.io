---
title: "Graduate Tech Jobs Analysis"
summary: "What entry-level tech adverts in four UK regions really offer, which skills they ask for, and how many are not jobs at all."
stack: ["Python", "SQL", "DuckDB", "pandas", "Reed API", "Streamlit", "Plotly", "pytest", "GitHub Actions"]
highlight: "Found that all 512 live \"trainee\" tech adverts on Reed in four UK regions were for training programmes, not jobs"
repo: "https://github.com/Chika256/graduate-tech-jobs-analysis"
demo: "https://graduate-tech-jobs-analysis-chika.streamlit.app/"
privateCode: false
image: "../../assets/projects/graduate-jobs-analysis.png"
imageAlt: "The graduate tech jobs dashboard: region and role filters, four headline figures and a bar chart of training programmes against vacancies in four regions."
featured: false
order: 11
category: "data"
---

## Problem

I am looking for a graduate tech job in London, Manchester, Liverpool or the East Midlands. I wanted to
know which skills employers ask for, using data instead of guesswork.

## What I built

A pipeline that collects entry-level tech adverts from the Reed API, removes repeats, and extracts
skills, pay and working pattern from the text. The results are in a notebook and a Streamlit dashboard
with region and role filters.

## Architecture

<ol class="flow">
<li><strong>Collect</strong> Searches the Reed API by region, role and level, and adds adverts I saved.</li>
<li><strong>Remove repeats</strong> Keeps one copy per title, company and region.</li>
<li><strong>Extract</strong> Finds skills, pay and working pattern, and spots training programmes.</li>
<li><strong>DuckDB</strong> Stores the full adverts on my computer only.</li>
<li><strong>Anonymous results</strong> Feed the notebook and the Streamlit dashboard.</li>
</ol>

## Hardest part

Working out what counted as a job. My first results were full of near-identical "trainee" adverts, and
reading them showed they were selling or offering courses. Reed's graduate filter also returned vice
president roles. I wrote rules to separate the two, then checked them against the adverts. One early rule
wrongly flagged real jobs because "your degree course" looked like "our course".

I also tested my own headline. Overall, 95% of adverts were training programmes, but my search included
the word "trainee". Without it, the figure was 47%, so I report both.

## Results

- **538 of 567 adverts were training programmes:** all 512 with "trainee" in the title, and 26 of the 55
  others.
- **Python (56%) and SQL (39%)** were the most requested technical skills in the 36 real vacancies.
- **Training programmes advertised higher pay:** a median top of £40,000 against £35,000 for real jobs.
- 36 vacancies is a small sample, so I give ranges and do not compare skills between regions.

## What I would do next

Collect again through January and February for a larger sample, and add a second job site to see whether
the pattern holds there.
