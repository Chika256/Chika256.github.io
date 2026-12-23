---
title: Fraud Detection System for Online Transactions
summary: An end-to-end machine learning pipeline and React dashboard that flags suspicious payments in real time and explains why.
stack: [Python, scikit-learn, XGBoost, Random Forest, Pandas, SMOTE, SHAP, Flask, SSE, React]
highlight: Real-time fraud inferences in under 50 ms
video: /videos/fraud-detection-demo.mp4
privateCode: true
image: ../../assets/projects/fraud-detection.jpg
imageAlt: The Fraud Detection Console dashboard, showing model status and controls for a simulated payment stream.
featured: true
order: 2
# TODO(Chika): add "Hardest part" and "What I would do next".
---

## Problem

A fraud score alone does not help an analyst decide what to do. They need it quickly, and they need to see which details of the transaction drove it.

## What I built

An end-to-end pipeline that trains fraud classifiers, serves them through an API and shows live results in a React dashboard.

- A Flask microservice preloads the trained XGBoost classifiers.
- Multi-threaded server-sent events (SSE) stream transactions every 400 ms.
- Colour-coded SHAP charts explain what drove each prediction.
- A `/feedback` endpoint stores analyst overrides for retraining.
- The API is rate-limited to 60 requests per minute.

## Architecture

<ol class="flow">
<li><strong>Training pipeline</strong> Pandas, SMOTE, Random Forest and XGBoost.</li>
<li><strong>Flask microservice</strong> Preloads the trained classifiers and scores transactions.</li>
<li><strong>SSE stream</strong> Sends a scored transaction every 400 ms.</li>
<li><strong>React dashboard</strong> Shows live results with SHAP explanations.</li>
<li><strong>Analyst feedback</strong> Overrides are stored for retraining.</li>
</ol>

## Results

- Fraud inferences served in under 50 ms.
- SHAP charts cut simulated analyst review time by 30%.
