---
title: iamfabri.com hub
summary: One content file builds my site in two languages, with CI/CD on GitHub Actions.
kind: featured
order: 3
status: Online.
image: ../../../assets/projects/hub.png
imageAlt: Home page of iamfabri.com, black with green lettering and a lantern beside the name
imageCaption: Screenshot of the live page.
links:
  - label: Open the site
    url: https://iamfabri.com
  - label: Code on GitHub
    url: https://github.com/iamfabri/iamfabri.github.io
---

## The problem

My games, projects and channels needed one address, in English and in Portuguese, without keeping two copies of every page by hand.

## What I decided

- Plain HTML, CSS and JavaScript. A small Node.js script builds the pages, with nothing to install.
- All text and cards live in one content file, in both languages.
- One address per language, so each can be shared.
- Fonts are stored on the site itself.

## CI/CD with GitHub Actions

Each push to the main branch starts a GitHub Actions pipeline:

1. **Build:** generate the pages.
2. **Check:** confirm that every internal link exists. If it fails, nothing is published.
3. **Deploy:** publish the site to GitHub Pages.
