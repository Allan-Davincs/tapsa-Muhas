---
name: "TAPSA MUHAS Design System"
description: "Academic, credible, student-led design system for TAPSA MUHAS (Tanzania Pharmaceutical Students' Association, MUHAS Chapter), built around #1E7B1E primary green, #14532D deep forest headings/footer, and #F0FDF4 mint surfaces."
---

## Overview

TAPSA MUHAS is the official student-led website for the Tanzania Pharmaceutical Students' Association chapter at Muhimbili University of Health and Allied Sciences (MUHAS) in Dar es Salaam. Its motto — **"TAPSA RISE, TAPSA SHINE"** — drives a credible, academic, and energetic experience tailored for pharmacy students accessing lecture notes, books, news, and events quickly on mobile phones, alongside freshers, lecturers, and institutional partners.

The visual language is **Clean Flat Academic Minimalism**: generous white space, crisp 8px grid alignment, large authentic campus photography, thin mint-green borders instead of heavy drop shadows, and high-contrast typography. It strictly avoids stock photography, purple or pink gradients, glassmorphism, and emoji icons.

## Colors

The palette is anchored in the official TAPSA MUHAS chapter emblem green (`#1E7B1E`), paired with deep academic forest green (`#14532D`) for headings and the footer, fresh mint (`#F0FDF4`) for alternating sections, crisp white (`#FFFFFF`) for primary surfaces, and clear clinical blue (`#0369A1`) reserved exclusively for text links and secondary actions.

- **Primary (`#1E7B1E`):** Primary action buttons, active navigation indicators, and brand accents. Pairs with pure white (`#FFFFFF`) text.
- **Dark Green (`#14532D`):** All section headings, brand wordmark, and the pinned site footer background.
- **Mint (`#F0FDF4`):** Alternating section backgrounds, subtle hover fills, and soft callout surfaces.
- **Link Blue (`#0369A1`):** Reserved strictly for inline links, secondary outlined actions, and external resource links.
- **Body Grey (`#475569`):** Primary reading copy and metadata on white and mint surfaces.
- **Outline (`#BBF7D0`):** Thin 1px structural borders on cards, dropdowns, and dividers in place of heavy shadows.

```yaml
colors:
  primary: "#1E7B1E"
  on-primary: "#FFFFFF"
  primary-hover: "#005307"
  dark-green: "#14532D"
  on-dark-green: "#FFFFFF"
  on-dark-green-muted: "#BBF7D0"
  mint: "#F0FDF4"
  on-mint: "#14532D"
  surface: "#FFFFFF"
  on-surface: "#14532D"
  surface-variant: "#F0FDF4"
  on-surface-variant: "#475569"
  link-blue: "#0369A1"
  on-link-blue: "#FFFFFF"
  body-grey: "#475569"
  outline: "#BBF7D0"
  outline-strong: "#4AA342"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

A two-family system built for fast scanning on mobile phones and authoritative academic hierarchy on desktop: **Plus Jakarta Sans** for headings and navigation labels, and **Inter** for all body copy at `16px` or larger.

All icons use **inline Lucide-style line SVGs** (`stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `fill="none"`). Do not use Material Symbols or emoji icons.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 56px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
  body-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
  label-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
```

## Layout & Spacing

Every layout sits on a strict **8px spacing grid** (with a `4px` micro-step only for tight icon-text pairing). Desktop pages use a centered max-width container (`1280px` with `24px`–`32px` horizontal padding), while mobile (`390px`) uses a fluid single-column grid with `16px` side margins.

All full-page layouts must use `min-h-screen flex flex-col` on the page wrapper with `flex-1` on `<main>` so the dark green `<footer>` stays pinned to the bottom of the viewport even on short pages. All interactive targets (nav items, dropdown triggers, buttons, footer links, mobile drawer accordions) must maintain at least a **44px** minimum touch target height (`min-h-[44px]`).

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
```

## Elevation & Depth

This is a **flat, border-driven** design system. Visual separation comes from alternating white (`#FFFFFF`) and mint (`#F0FDF4`) section bands, generous whitespace, and crisp `1px` borders in `#BBF7D0` (`border-outline`). Heavy drop shadows are prohibited; only floating menus (such as header dropdowns) may use a subtle `1px` `#BBF7D0` border with minimal elevation (`shadow-sm`) to separate from page content beneath.

## Shapes

Cards and containers use a consistent **12px** (`rounded-md`) corner radius. Buttons and form inputs use **8px** (`rounded`), and small badges or status pills use **9999px** (`rounded-full`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Hover color transitions and focus rings land in `120ms`, while dropdown menus and mobile navigation drawers slide or fade smoothly in `200ms`. Always respect `prefers-reduced-motion` and animate only `opacity`, `transform`, and color properties.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Credible, academic, energetic, and student-led. Clear, direct language that helps pharmacy students find notes, books, and campus events without fluff.
- **Capitalisation:** Title Case for navigation items, button labels, and major headings; sentence case for body copy and descriptions.
- **Accessibility & Focus:** Every interactive element must display a visible 2px focus ring (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`) and meet WCAG AA contrast.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Dropdown Menu** → `@components/dropdown-menu.html` — `dropdown-menu-standard`, `dropdown-menu-with-icon`, `dropdown-menu-with-submenu`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** use `#1E7B1E` for primary buttons, `#14532D` for headings and footer, `#0369A1` only for links and secondary actions, and `#F0FDF4` for alternate sections.
- **Do** use `Plus Jakarta Sans` for headings and `Inter` at `16px+` for body copy.
- **Do** use inline Lucide-style `<svg>` line icons and authentic campus photography.
- **Do** ensure every interactive element meets the `44px` minimum touch target and has a visible focus state.
- **Don't** use stock photos, purple or pink gradients, emoji icons, or heavy drop shadows.
- **Don't** use `backdrop-blur` or glassmorphism.
