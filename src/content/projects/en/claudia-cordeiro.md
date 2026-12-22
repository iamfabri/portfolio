---
title: Claudia Cordeiro's website
summary: The site of a YouTube channel, with a script that brings in new videos from its public feed.
kind: featured
order: 2
status: Online.
image: ../../../assets/projects/claudia.png
imageAlt: Home page of the Claudia Cordeiro website, with the channel's latest video
imageCaption: Screenshot of the live page. The site is in Portuguese.
links:
  - label: Open the site
    url: https://iamfabri.com/claudia-cordeiro/
  - label: Code on GitHub
    url: https://github.com/iamfabri/claudia-cordeiro
---

## The problem

The channel's site should show the new videos without anyone editing it.

## What I decided

- Use the channel's public YouTube feed, so no API key is needed.
- Save the data only when something changed.
- Treat a broken or empty feed as an error. It shows up instead of passing in silence.

## How the update works

- A GitHub Action, set to run every 6 hours, runs a Python script that reads the feed.
- New videos are sorted into categories by their titles.
- If there is a change, the Action commits the new data. If the feed fails, the run is marked as failed.
