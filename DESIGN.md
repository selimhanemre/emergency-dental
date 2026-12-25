---
name: Emergency Dental Arkansas
description: Enamel Wayfinding — high-contrast urgent dental care signage anchored by deep navy, emergency red, and clinical white.
colors:
  emergency-navy: "#001238"
  navy-mid: "#0e2452"
  signal-red: "#c40000"
  signal-red-deep: "#9c0000"
  enamel-white: "#ffffff"
  enamel-tint: "#f5f7fa"
  enamel-panel: "#eef2f7"
  ink-primary: "#12203a"
  ink-secondary: "#2e415e"
  ink-muted: "#4b5d78"
  rule-ledger: "#c8d2e0"
  rule-soft: "#e2e7ef"
  status-open: "#0f6e3f"
typography:
  display-hero:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "5.2rem"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.01em"
  display-section:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "3.35rem"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.005em"
  display-sub:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "2.05rem"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "0.01em"
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.58
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 700
    letterSpacing: "0.08em"
rounded:
  none: "0px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 4rem)"
  section: "clamp(4rem, 7vw, 6rem)"
  field-gap: "1rem"
components:
  button-call:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.enamel-white}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.6rem"
  button-call-hover:
    backgroundColor: "{colors.signal-red-deep}"
  button-book:
    backgroundColor: "{colors.emergency-navy}"
    textColor: "{colors.enamel-white}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.6rem"
  button-book-hover:
    backgroundColor: "{colors.navy-mid}"
  button-outline:
    backgroundColor: "{colors.enamel-white}"
    textColor: "{colors.emergency-navy}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.6rem"
  hours-bar:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.enamel-white}"
    height: "40px"
---

# Design System: Emergency Dental Arkansas

## Overview

**Creative North Star: "Enamel Wayfinding"**

Emergency Dental Arkansas is designed like high-contrast municipal urgent-care signage—calm, legible, and direct for patients reading on a phone while dealing with sudden tooth pain. Every color and structural line traces directly to the clinic's printed storefront banner (`assets/banner.png`), stripping away generic soft-teal dental templates, rounded card soup, and glossy stock clichés.

The system balances immediate action with clinical honesty. Sharp zero-radius enamel panels, deep navy horizontal anchors, and signal-red hours bands guide visitors effortlessly from urgent evening/weekend relief and extractions down into permanent dental implants and custom crowns.

**Key Characteristics:**
- Pure enamel white canvas framed by 2px deep navy structural bars and 1px ledger seams.
- Signal red reserved strictly for active hours, urgent care markers, and primary call/submit actions.
- Self-hosted condensed signage headlines paired with hyperlegible body copy and tabular numerals on phone numbers and hours.
- Real enhanced clinic photography with solid high-contrast navy caption bars and native `<dialog>` zoom lightbox.
- Zero corner radius across buttons, frames, forms, tabs, and plaques for unmistakable signage clarity.

## Colors

A disciplined three-color signage palette anchored in the clinic's physical banner, meeting WCAG AA contrast across every surface.

### Primary
- **Emergency Navy** (`#001238`): Wordmark, primary headings, 2px structural dividers, form frames, secondary buttons, appointment band ground, and photo caption bars.
- **Navy Mid** (`#0e2452`): Hover state for navy buttons.

### Secondary
- **Signal Red** (`#c40000`): Top clinic hours bar, primary call CTA, urgent step marker, active highlight word, and focus outline.
- **Signal Red Deep** (`#9c0000`): Hover state for red call and submit buttons.

### Neutral
- **Enamel White** (`#ffffff`): Primary page ground, form sheet, and button ink on navy/red surfaces.
- **Enamel Tint** (`#f5f7fa`): Alternating quiet section band ground.
- **Enamel Panel** (`#eef2f7`): Header surface for interactive comparison panel and subtle notes.
- **Ink Primary** (`#12203a`): Main text color on light surfaces.
- **Ink Secondary** (`#2e415e`): Supporting body prose and service descriptions.
- **Ink Muted** (`#4b5d78`): Secondary metadata, subtle hints, and address sublabels.
- **Rule Ledger** (`#c8d2e0`) and **Rule Soft** (`#e2e7ef`): 1px horizontal and vertical ledger seams.

### Status
- **Status Open** (`#0f6e3f`): Form confirmation border and heading ink on `#eef7f2` ground.

### Named Rules
**The Signal Discipline Rule.** Signal Red marks urgency, open hours, and primary conversion actions—never decorative backgrounds or passive body copy.

**The True Ground Rule.** Use solid high-contrast caption bars (`rgba(0, 18, 56, 0.9)`) behind white overlay text on photography so legibility holds before and after images load.

## Typography

**Display Font:** `Barlow Condensed` (self-hosted WOFF2, weights 400 and 700, uppercase signage headings).
**Body Font:** `Atkinson Hyperlegible Next` (self-hosted variable WOFF2, weights 400–700, built for effortless scanning under stress).

### Hierarchy
- **Display Hero** (700, `clamp(3.15rem, 6.1vw, 5.2rem)`, line-height 0.94, tracking -0.01em): Main hero headline.
- **Display Section** (700, `clamp(2.2rem, 4.1vw, 3.35rem)`, line-height 0.98): Major section titles.
- **Display Sub** (700, `clamp(1.65rem, 2.4vw, 2.05rem)`, line-height 1.06): Step headings and gallery subheads.
- **Body** (400, `1rem`, line-height 1.58, max measure 65–72ch): Lead copy, descriptions, and FAQ answers.
- **Label** (700, `0.85–0.88rem`, uppercase, tracking 0.08em): Badges, wayfinding tags, and tabular hours.

## Layout

Single centered container (`max-width: 1312px`) with fluid horizontal gutters (`clamp(1.25rem, 4vw, 4rem)`) and alternating full-width enamel white and tinted (`#f5f7fa`) bands. Section vertical padding scales from `4rem` to `6rem`.

- **Desktop (>1080px):** Asymmetric split hero (`1.12fr / 0.88fr`), 4-column wayfinding bar, 3-column extraction-to-implant pathway, 2-column service ledgers, and 12-column aligned clinic gallery (top row `5/4/3` at uniform `280px` height; bottom row `6/6` at `390px` height).
- **Tablet (641px–1080px):** Stacked hero and care splits; 2-column wayfinding index and gallery; mobile menu drawer replaces inline nav.
- **Mobile (≤640px):** Single-column flow with sticky bottom call/book dock (`54px` minimum height plus safe-area inset).

## Elevation & Depth

Flat architectural signage with zero drop shadows. Hierarchy relies strictly on tonal enamel banding (`#ffffff`, `#f5f7fa`, `#001238`), 2px solid navy framing rules, and 1px ledger seams (`#c8d2e0`). The sole layered surface is the native `<dialog>` photo lightbox over a `rgba(0, 18, 56, 0.78)` backdrop.

## Shapes

Strict zero-radius (`0px`) geometry across buttons, inputs, photo frames, badges, tabs, and modals—echoing cut enamel signage and printed clinic schedules. Only live status indicator dots remain circular (`50%`).

## Components

- **Top Signal Bar:** Full-width `#c40000` bar displaying live Central-Time clinic/call status pill, clinic treatment hours, and tap-to-call link with tabular numerals.
- **Sticky Header:** White bar with 2px navy bottom rule, transparent tooth-cross logo mark, single-line wordmark, concise links, segmented `EN / ES` language switch, and navy CTA button.
- **Pain → Smile Hero Pair:** Two matched `3:4` framed photos joined by a red directional arrow tile, contrasting urgent tooth pain against a natural restored smile.
- **Interactive Post-Extraction Tabs:** Hairline-bordered comparison panel switching cleanly between `Dental Implant`, `Dental Crown`, and `What If I Wait?`.
- **Service Ledger Rows:** Unboxed hairline rows with inline action arrow; clicking jumps to `#book` and pre-selects that exact service.
- **Gallery Lightbox:** Native `<dialog>` modal triggered by any clinic photo button, displaying full-resolution imagery and localized EN/ES caption.
- **Appointment Form:** High-contrast square-corner white sheet inside the deep-navy contact band with live inline validation and pre-filled `mailto:` + direct `tel:` confirmation actions.

## Do's and Don'ts

### Do:
- **Do** keep `font-variant-numeric: tabular-nums` on every phone number and hours row.
- **Do** keep Call/Scheduling hours (`Mon–Sun 8 AM–8 PM`) clearly distinct from Clinic Treatment hours (`Mon–Fri 6 PM–9 PM · Sat–Sun 8 AM–7 PM`).
- **Do** keep every badge (`SAME-DAY`, `LONG-TERM`) on one line with `white-space: nowrap`.
- **Do** use real enhanced clinic photos for interior and chairside proof.
- **Do** maintain full English and Spanish parity via `data-i18n` and `app.js`.

### Don't:
- **Don't** add eyebrow/kicker labels directly above section headings.
- **Don't** introduce soft-teal gradients, rounded card shadows, or drop shadows.
- **Don't** use the excluded Unsplash x-ray (`photo-1588776814546-1ffcf47267a5`) or outdoor building (`photo-1600585154340-be6161a56a0c`) stock photos.
- **Don't** fabricate patient star ratings, exact procedure prices, or doctor biographies.
- **Don't** drop the required 911/ER clinical disclaimer or same-day availability notice.
