---
title: Teacher Fabri
summary: English lessons explained in Portuguese, with exercises corrected on the spot.
kind: featured
order: 4
status: Online, in an early stage. The first lesson is Verb to be; other areas are marked as coming soon.
image: ../../../assets/projects/english.png
imageAlt: Home page of Teacher Fabri, in dark green, with a notebook showing the verb to be
imageCaption: Screenshot of the live page.
links:
  - label: Open the site
    url: https://iamfabri.com/english/
  - label: Code on GitHub
    url: https://github.com/iamfabri/english
---

## The problem

Brazilian students who want a lesson explained in Portuguese, with practice right after it, and no sign-up.

## What I decided

- A static site built with Astro and TypeScript: no backend, no accounts, no tracking.
- Each lesson is one file, checked when the site is built, so a mistyped field stops the build.
- British English as the base, showing where American English differs.

## What happens on its own

Each push runs the type check and the tests, and publishes only if they pass.
