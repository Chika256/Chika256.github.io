---
title: CycleNest Orchestrator
summary: A service-oriented Java backend for a peer-to-peer rental ecosystem.
stack: [Java 17, MongoDB, Embedded Tomcat, Caffeine, JMeter, Docker]
highlight: Stress-tested with JMeter at up to 50,000 concurrent users
label: Backend / API
privateCode: true
image: ../../assets/projects/cyclenest.png
imageAlt: "Diagram: a client calls a Java 17 service, which uses OSRM for routing, a Caffeine cache and MongoDB."
featured: false
order: 4
# TODO(Chika): add example requests and JSON responses, a Postman screenshot,
# the JMeter results, "Hardest part" and "What I would do next".
---

## Problem

In a peer-to-peer rental service, people need to find items near them and know how far away they really are. Those lookups have to stay responsive under heavy load.

## What I built

A Java backend running on Embedded Tomcat. It has no frontend.

- REST endpoints with geospatial queries.
- OSRM routing for real-time distances and durations.
- Caffeine caching in front of MongoDB.
- Docker packaging, automated health checks, and SLF4J/Logback logging.

## Architecture

<ol class="flow">
<li><strong>Client</strong> Sends a REST request.</li>
<li><strong>Java 17 service on Embedded Tomcat</strong> Handles the request.</li>
<li><strong>Caffeine cache</strong> Sits in front of the database.</li>
<li><strong>MongoDB</strong> Runs the geospatial queries.</li>
<li><strong>OSRM</strong> Provides distances and durations.</li>
</ol>

## Results

The caching was validated with JMeter stress tests at up to 50,000 concurrent users.
