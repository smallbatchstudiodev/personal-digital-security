# Contributing to the Personal Digital Security Guide

Thank you for helping keep this guide accurate, calm, and easy for everyday readers to follow.

## Ways You Can Help

- **Flag outdated menu names or steps:** Operating systems (iOS, Android, macOS, Windows) and account dashboards (Google, Apple, Bitwarden) change their settings menus regularly.
- **Report broken or outdated links:** Let us know if an official vendor link stops working or points to an old page.
- **Spot jargon or confusing phrasing:** If a step in **Layer 1: Essentials** feels too technical or unclear, suggest simpler wording.
- **Fix typos or formatting:** Small copyedits are always welcome.

## Option 1: Open an Issue (No Git Required)

If you don't use Git or Markdown, open a new issue using the **Report Outdated Steps or Broken Link** template in the **Issues** tab and tell us which page needs attention.

## Option 2: Suggest an Edit Directly (Pull Request)

1. Click the **"Edit page"** link at the bottom of any page on the live site (or browse `src/content/docs/` in this repository).
2. Make your edit in GitHub's web editor (GitHub will automatically create a fork for you) and open a **Pull Request** against `main`.
3. If you are updating platform steps, please update the `Last verified:` date pill at the top of that page.

## Content Guidelines

- **Keep Layer 1 focused:** Only include the highest-impact steps in `src/content/docs/guides/`. Secondary or advanced tweaks belong in **Layer 2: Optional Hardening** (`src/content/docs/hardening/index.md`).
- **Plain language, no fear-mongering:** Write calmly and practically for non-technical readers. Avoid jargon where everyday words work.
- **Respect the disclaimer:** Avoid absolute promises like "100% safe" or "guarantees protection."
