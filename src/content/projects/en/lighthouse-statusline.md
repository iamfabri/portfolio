---
title: Lighthouse Status Line
summary: A status line for Claude Code that shows context and usage limits before you run out of them.
kind: featured
order: 1
status: Open source (GPL-3.0).
image: ../../../assets/projects/lighthouse.png
imageNarrow: ../../../assets/projects/lighthouse-narrow.png
imageAlt: Lighthouse status line in a terminal, with bars for context, session and weekly usage
imageCaption: Illustration with sample data, from the project's repository.
links:
  - label: Code on GitHub
    url: https://github.com/iamfabri/lighthouse-statusline
---

Tested on Windows 11 only.

## The problem

While working with an AI coding tool (in my case, Claude Code), the context window and the usage limits can run out in the middle of a task. The point is to see them before that happens.

## What I decided

- What appears: date and time, account, session length and estimated cost, model, folder, context, and the 5-hour and weekly limits with their reset times.
- The installer backs up the settings file first and changes only the status line entry.
- It runs locally and makes no network requests.
- The code is open, under the GPL.

## How AI took part

I built it with AI. I defined what to show, tested it, adjusted it and published it.

## What happens on its own

- Bars turn yellow at 50% and red at 80%.
- The installer makes the backup and writes the setting.
- The weekly figure is shared between open sessions, so two windows agree.
