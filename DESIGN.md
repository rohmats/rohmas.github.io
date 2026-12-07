---
name: rohmats.github.io
description: Editorial technical portfolio and GitHub repository index for Rohmat S
colors:
  dark-bg: "#0f1115"
  dark-bg-alt: "#14171d"
  dark-surface: "#181c24"
  dark-surface-hover: "#1f242f"
  dark-border: "#2a303c"
  dark-control-border: "#606a7c"
  dark-text: "#eaecef"
  dark-text-muted: "#a1aab8"
  dark-accent: "#e5a93b"
  dark-accent-hover: "#f0b94f"
  dark-accent-ink: "#111317"
  light-bg: "#f6f5f0"
  light-bg-alt: "#eceae2"
  light-surface: "#ffffff"
  light-surface-hover: "#f2f0ea"
  light-border: "#d6d2c6"
  light-control-border: "#787368"
  light-text: "#17191e"
  light-text-muted: "#525866"
  light-accent: "#824c00"
  light-accent-hover: "#6a3d00"
  light-accent-ink: "#ffffff"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(1.875rem, 4.2vw, 2.875rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Plus Jakarta Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(1.5rem, 2.5vw, 1.875rem)"
    fontWeight: 700
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Plus Jakarta Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
rounded:
  sm: "4px"
  md: "8px"
components:
  button-primary:
    backgroundColor: "{colors.dark-accent}"
    textColor: "{colors.dark-accent-ink}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
  button-secondary:
    backgroundColor: "{colors.dark-surface}"
    textColor: "{colors.dark-text}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
---

# Design System

Dial: ENERGY 1 / RHYTHM 2 / MOTION 1

## Overview

A calm, high-contrast technical workbench aesthetic for `rohmats.github.io`. The page prioritizes fast scanning of Data Science, ML, and engineering projects over decorative effects.

## Colors

- **Primary Accent:** Warm amber (`#e5a93b` in dark mode, `#824c00` in light mode) reserved for primary CTAs, active filter tabs, links, and focus indicators.
- **Neutrals:** Deep slate surfaces (`#0f1115` to `#181c24`) in dark mode and warm paper neutrals (`#f6f5f0` to `#ffffff`) in light mode.
- **Control Borders:** Dedicated `--control-border` tokens (`#606a7c` dark, `#787368` light) ensure interactive boundaries meet WCAG 1.4.11 (>= 3:1) without making structural dividers heavy.

## Typography

- **Sans (`Plus Jakarta Sans`):** Chosen for clear Indonesian/English technical prose and compact headings without generic SaaS display gimmicks.
- **Mono (`IBM Plex Mono`):** Reserved strictly for technical metadata (`eyebrow-line`, `tag-lang`, `meta-date`, `repo-status`, `workbench-row dt`, and `panel-title`) to separate data labels from prose.

## Layout

- **Container:** `max-width: 1120px` with `20px` mobile / `28px` tablet+ inline padding.
- **Breakpoints:** Mobile-first single column (`< 640px`), tablet 2-column grids (`640px`–`899px`), and desktop asymmetric hero (`1.3fr 0.7fr`), asymmetric featured projects (`1.05fr 1fr`), and 3-column repository index (`>= 900px`).

## Elevation & Depth

- Flat tonal layering (`--bg`, `--bg-alt`, `--surface`) separated by `1px solid var(--border)` hairlines. No drop shadows or backdrop-filter glassmorphism.

## Shapes

- Crisp functional radii: `4px` (`--radius-sm`) for buttons, inputs, tags, and nav items; `8px` (`--radius-md`) for project cards and state panels. No uniform pill shapes.

## Components

- **Buttons & Tabs:** Minimum `44px` touch target height, `cursor: pointer`, and `2px solid var(--accent)` focus-visible outline with `3px` offset.
- **Repository Index:** Includes explicit loading (`#repo-status`), empty (`#repo-empty`), and error (`#repo-error`) states alongside `FALLBACK_REPOS`.

## Do's and Don'ts

- **Do:** Keep the single-accent palette, flat surface hierarchy, and real GitHub repository data.
- **Don't:** Add drop shadows, glassmorphism, decorative status dots, or unverified metrics.
