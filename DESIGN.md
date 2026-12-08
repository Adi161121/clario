---
name: Clario
description: A restrained store operations interface with neutral surfaces and functional color cues
colors:
  canvas: "#F3F4F6"
  surface: "#FFFFFF"
  surface-subtle: "#F3F4F6"
  text-primary: "#111111"
  text-secondary: "#374151"
  text-muted: "#4B5563"
  border: "#E5E7EB"
  border-subtle: "#E5E7EB"
  primary: "#111111"
  primary-hover: "#333333"
  primary-mid: "#111111"
  primary-soft: "#E5E7EB"
  primary-wash: "#F9FAFB"
  on-primary: "#FFFFFF"
  success: "#166534"
  success-soft: "#DCFCE7"
  warning: "#713F12"
  warning-soft: "#FEF9C3"
  danger: "#4B5563"
  danger-soft: "#E5E7EB"
  chart-revenue: "#2563EB"
  chart-sales: "#E5E7EB"
  chart-sales-active: "#3B82F6"
typography:
  display:
    fontFamily: "Manrope, 'DM Sans', sans-serif"
    fontSize: "clamp(24px, 2.2vw, 29px)"
    fontWeight: 700
    letterSpacing: "-1.1px"
  title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    letterSpacing: "-0.8px"
  body:
    fontFamily: "'Segoe UI', sans-serif"
    fontSize: "12px"
    fontWeight: 400
  label:
    fontFamily: "'Segoe UI', sans-serif"
    fontSize: "10px"
    fontWeight: 600
  mono:
    fontFamily: "'Segoe UI Mono', Consolas, monospace"
    fontSize: "9px"
    letterSpacing: "0.02em"
rounded:
  xs: "4px"
  sm: "7px"
  md: "8px"
  lg: "12px"
  pill: "20px"
  circle: "50%"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  page-x: "38px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    height: "38px"
    padding: "0 13px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.sm}"
    height: "38px"
    padding: "0 13px"
  input-search:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    height: "38px"
    padding: "0 10px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "19px"
  nav-item-active:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    height: "43px"
    padding: "0 12px"
  status-completed:
    backgroundColor: "{colors.success-soft}"
    textColor: "{colors.success}"
    rounded: "{rounded.pill}"
    padding: "4px 8px"
  status-pending:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.warning}"
    rounded: "{rounded.pill}"
    padding: "4px 8px"
  status-refunded:
    backgroundColor: "{colors.danger-soft}"
    textColor: "{colors.danger}"
    rounded: "{rounded.pill}"
    padding: "4px 8px"
---

# Design System: Clario

## Overview

**Creative North Star: "The Quiet Merchant Index"**

Clario presents a quiet, scan-first operating view: a cool-gray canvas, white analysis surfaces, and near-black typography keep store performance legible. Near-black leads actions and navigation; vibrant blue marks Revenue, muted gray keeps inactive Sales bars quiet, and a subtle blue gradient highlights the hovered bar. Soft green, yellow, and gray pills clarify growth and transaction status.

**Key Characteristics:**
- Cool-gray canvas with crisp white surfaces
- Near-black actions and primary text; charcoal and gray text roles
- Blue primary chart series and muted-gray secondary Sales bars, with green, yellow, and gray state indicators
- Explicit text labels for statuses and chart series

## Colors

The foundation is neutral: white surfaces, a cool-gray canvas, crisp borders, and charcoal text. Color is reserved for data series and semantic status indicators.

### Primary
- **Near Black** (`colors.primary`): Primary actions, active navigation, focus accents, the brand mark, and the revenue line.
- **Action Hover** (`colors.primary-hover`): Hover or pressed-depth treatment for primary actions.
- **Primary Mid** (`colors.primary-mid`): Monochrome secondary brand icon and search-focus detail.
- **Selected Gray** (`colors.primary-soft`): Active navigation, avatars, range selection, and low-emphasis selected fills.
- **Surface Wash** (`colors.primary-wash`): Hover background and quiet neutral card fills.
- **On Primary** (`colors.on-primary`): Text and icons on near-black actions.

### Secondary
- **Positive Green** (`colors.success`): Positive growth and Completed labels use dark green text.
- **Positive Wash** (`colors.success-soft`): Soft green pill fill for growth and Completed.

### Tertiary
- **Pending** (`colors.warning`): Dark amber text on a pale yellow pill.
- **Pending Wash** (`colors.warning-soft`): Soft yellow fill for the Pending status.
- **Refunded Gray** (`colors.danger`): Gray text for Refunded.
- **Refunded Wash** (`colors.danger-soft`): Light gray fill for the Refunded status.

### Neutral
- **Cool-Gray Canvas** (`colors.canvas`): Page background behind cards and panels.
- **White Surface** (`colors.surface`): Sidebar, topbar, cards, popovers, and controls.
- **Subtle Gray Surface** (`colors.surface-subtle`): Table headers, segmented-control wells, neutral avatar fills, and dividers.
- **Near-Black Text** (`colors.text-primary`): Headlines, values, and primary labels.
- **Secondary Text** (`colors.text-secondary`): Body copy and active controls.
- **Muted Text** (`colors.text-muted`): Captions, metadata, and table labels.
- **Crisp Border** (`colors.border`): Structural outlines.
- **Subtle Border** (`colors.border-subtle`): Inner separators and low-emphasis outlines.
- **Revenue Series** (`colors.chart-revenue`): Vibrant blue line and dot.
- **Sales Series** (`colors.chart-sales`): Muted gray inactive bars.
- **Sales Active** (`colors.chart-sales-active`): Subtle blue gradient for the hovered bar.

**The Single-Action Rule.** Keep near-black as the primary action and selection color. Reserve blue for Revenue and active Sales data, and green, yellow, and gray for growth and status pills.

**The Explicit-State Rule.** Use soft green for Completed, pale yellow for Pending, and gray for Refunded, always paired with an explicit status label.

**The Primary/Secondary Series Rule.** Use `--color-chart-revenue` (`#2563EB`) for the primary series and `--color-chart-sales` (`#E5E7EB`) for inactive secondary bars. Only the hovered Sales bar uses the `--color-chart-sales-active` (`#3B82F6`) gradient; keep series names visible.
Why: Purple Sales bars felt like “AI slop”; the preferred Apple-style treatment is restrained gray with a blue active highlight.
<!-- 2026-12-07: "The purple bar chart looks too much like 'AI slop'. Let's change it to an Apple-style aesthetic." -->

## Typography

**Display Font:** Manrope (with DM Sans and sans-serif fallbacks)
**Body Font:** Segoe UI (sans-serif)
**Label/Mono Font:** Segoe UI / Segoe UI Mono

Manrope supplies compact, confident numerals and headlines; Segoe UI remains the body and control fallback with a familiar enterprise rhythm. Letter spacing tightens display and numeric hierarchy while small operational labels remain tracked.

### Hierarchy
- **Display** (750, clamp(32px, 3vw, 42px), line-height 1.08): Dashboard headline.
- **Metric** (700, clamp(34px, 3vw, 46px), line-height 1.05): Dashboard KPI values.
- **Title** (700, 24px): Panel headings and compact numeric summaries.
- **Panel Heading** (600-700, 13-14px): Chart and table titles.
- **Body** (400, 12px): General interface copy and search inputs.
- **Label** (600, 9-11px): Metadata, controls, change badges, and table headers.
- **Mono** (9px, 0.02em tracking): Transaction identifiers.

**The Numeral Anchoring Rule.** Page and metric values use Manrope when numbers need emphasis; supporting prose and controls remain Segoe UI.

## Layout

The desktop shell uses a fixed 248px sidebar and a main column capped at 1600px. The sticky topbar is 69px tall, with 38px horizontal inset at standard desktop widths and 26px inset below 1150px. Dashboard content uses 48px top, 56px horizontal, and 60px bottom padding; it contracts to 40px/28px below 1150px and 30px/18px below 600px. Other pages retain the standard 35px/38px/48px padding.

The Dashboard starts directly with the greeting and Download report action, then a spacious, continuous four-cell KPI surface: 204px minimum height on desktop, larger Manrope values, light-gray labels, and only thin internal dividers. Individual KPI cells have no borders or shadows. At 1150px the panel changes to a 2×2 grid with both vertical and horizontal dividers and remains 2×2 on mobile. Revenue and sales panels use a 70:30 split on wide screens, preserving at least 280px for Sales (250px below 1150px), then collapse to one column at 850px. Analytics uses two equal chart columns on wide screens and one below 850px.

The 1440×900 first viewport retains the 248px sidebar and 69px sticky topbar. The Dashboard greeting and Download report action lead directly into the enlarged continuous KPI panel, the 70:30 Revenue/Sales chart row, then recent transactions.

Responsive transitions occur at 1500px, 1150px, 850px, and 600px. At 850px the sidebar becomes an off-canvas drawer and the mobile menu is revealed. At 600px the topbar is 61px tall, Dashboard padding remains airy at 18px horizontally, KPI values scale to fit a 2×2 layout, panel padding becomes 13-15px, and dense tables retain a 700px horizontal scroll width.

Spacing repeats 8, 12, 16, 20, and 24px as the primary rhythm. Dashboard uses a wider 32px tab cadence and larger 30-34px KPI-cell insets; compact controls and non-dashboard panels retain their tighter rhythm.

**The Scan-First Grid Rule.** Lead with the Dashboard greeting, then the continuous KPI surface, analysis panels, and transaction details. Preserve a clear 32px+ separation around the KPI group and a stable 16px chart gap.

## Elevation & Depth

Depth is subtle and mostly structural: cards use a hairline boundary plus an ambient low shadow. The canvas/surface contrast is the main elevation cue; popovers and tooltips use stronger local charcoal shadows; primary buttons add a restrained near-black halo. A translucent topbar relies on backdrop blur.

### Shadow Vocabulary
- **Card** (`0px 0px 0px 1px rgb(17 17 17 / 6%), 0px 1px 2px -1px rgb(17 17 17 / 6%), 0px 2px 4px 0px rgb(17 17 17 / 4%)`): Low lift for cards, panels, and summaries.
- **Primary Halo** (`0 3px 8px rgb(17 17 17 / 16%)`): Light neutral depth on primary actions.
- **Popover** (`0 12px 32px rgb(17 17 17 / 12%)`): Floating menus and profile surfaces.
- **Tooltip** (`0 8px 24px rgb(17 17 17 / 8%)`): Chart tooltip separation.

**The Quiet-Lift Rule.** Do not use hard offset shadows or dramatic depth. Lift only enough to separate an interactive or floating surface from the cool-gray canvas.

## Shapes

Clario uses gently rounded rectangles with a consistent 12px card radius, 8-10px controls and icons, 7px buttons and range controls, and pill-shaped status badges. Avatars and notification dots are circular. Borders are 1px where present, never heavy or double-lined.

**The Rounded-Utility Rule.** Larger radii belong to containers; compact controls, tabs, and icon tiles use 7-9px corners.

## Components

### Buttons
- **Shape:** 7px radius, 38px height, 13px horizontal padding.
- **Primary:** Near-black fill, white text, restrained near-black halo.
- **Hover / Active:** Hover to #333333; active states move 1px downward.
- **Secondary:** White surface, crisp gray border, secondary-text label, subtle gray fill on hover.
- **Focus:** 3px near-black outline with 2px offset.

### Inputs / Fields
- **Style:** 38px search field, 8px radius, crisp 1px border, white fill.
- **Focus:** Near-black border plus a 3px #E5E7EB ring.
- **Search:** Inline search icon, muted placeholder, compact keyboard shortcut badge.

### Cards / Containers
- **Corner Style:** 12px radius.
- **Background:** White surface.
- **Shadow Strategy:** Hairline plus low ambient card shadow.
- **Internal Padding:** 17-19px on KPI and panels; transaction table is edge-to-edge within the card.

### Navigation
- **Sidebar:** Fixed 248px white rail, crisp border, 27px top padding.
- **Brand:** Manrope 23px 800, tight tracking, and a 31px near-black mark.
- **Items:** 43px rows, 8px radius, muted text by default, #F9FAFB wash on hover, #E5E7EB fill and semibold near-black text when active.
- **Mobile:** Sidebar is fixed to the left and capped at 280px (`width: min(280px, calc(100vw - 32px))`). Use frosted white glass (`rgba(255, 255, 255, 0.7)`) with a 20px backdrop blur and a 1px `rgba(0, 0, 0, 0.05)` border. A semitransparent dark backdrop covers the remaining screen and closes the drawer when clicked; Escape also closes it.

### Status / Chips
- **Growth:** Positive percentages use dark green text on a soft green pill.
- **Completed:** Dark green text on #DCFCE7, explicitly labeled Completed.
- **Pending:** Dark amber text on #FEF9C3, explicitly labeled Pending.
- **Refunded:** Gray text on #E5E7EB, explicitly labeled Refunded.
- **Shape:** Pill radius, 4px vertical and 8px horizontal padding, and a 5px dot.

### Charts
- **Revenue:** #2563EB line and dot with a translucent blue fill fade.
- **Sales:** #E5E7EB inactive bars; the hovered bar uses a subtle #3B82F6 gradient. Bars have a 30px maximum width and 5px top radius.
- **Axes / Grid:** #374151 axis text and #E5E7EB dashed horizontal gridlines.
- **Tooltip:** White surface, crisp border, 10px radius, and an 8px charcoal shadow.

### Tables
- **Header:** Subtle gray surface, 9px semibold muted labels.
- **Rows:** 11px vertical and 15px horizontal padding, 1px subtle-border divider.
- **Identity:** Circular 30px initials avatar, customer name, muted email, and monospace transaction ID.
- **Mobile:** Preserve table structure with horizontal overflow at a 700px minimum width.

## Do's and Don'ts

### Do:
- **Do** use cool-gray canvas and white surfaces for the scan-first operating hierarchy.
- **Do** keep near-black concentrated on primary actions, active navigation, and focus.
- **Do** reserve blue for the Revenue line and active Sales bar; keep inactive Sales bars muted gray.
- **Do** preserve Manrope for brand and emphasized numerals and Segoe UI for body copy.
- **Do** keep cards at 12px radius and low ambient elevation.
- **Do** preserve the continuous 4-cell KPI surface and 70:30 Revenue/Sales split on wide layouts.
- **Do** collapse the fixed sidebar at 850px and preserve table reading via horizontal overflow.

### Don't:
- **Don't** use color outside the specified chart and status roles or introduce decorative gradients.
- **Don't** use coded status names or decorative gradients.
- **Don't** replace the neutral hierarchy with heavy borders or dramatic shadows.
- **Don't** use hard offset shadows or oversized decorative depth.
- **Don't** use bright full-area brand backgrounds outside primary actions and selected small surfaces.
- **Don't** remove status labels or chart-series labels and rely on color alone.
