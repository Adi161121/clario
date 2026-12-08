---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["src/index.css","src/App.css","src/pages/Dashboard.tsx","src/pages/Analytics.tsx","src/pages/Transactions.tsx","src/components/TransactionsTable.tsx","src/components/Charts.tsx"]
---

# Clario app surface

Scope: App shell and Dashboard, Analytics, and Transactions views. Mode: Operate.
Audience and task: Small-business owners and store managers scan store activity, compare date ranges, and find recent transactions.
Content and proof: Revenue, orders, users, growth, sales charts, labeled transaction statuses, search, CSV export, and existing transaction IDs.
Constraints: Preserve current data and interactions, responsive behavior, accessibility, and type choices. Keep the high-contrast neutral base; reserve blue/purple for chart series and soft green/yellow/gray for growth and transaction-status pills.
Unresolved: None. White surfaces (#FFFFFF), a cool-gray app canvas (#F3F4F6), near-black text/actions (#111111), crisp borders (#E5E7EB), Revenue blue (#2563EB), inactive Sales gray (#E5E7EB) with a hovered blue gradient (#3B82F6), positive green (#166534 on #DCFCE7), Pending yellow (#713F12 on #FEF9C3), and Refunded gray (#4B5563 on #E5E7EB) are pinned.

## Direction contract

THESIS: A merchant index keeps daily figures and transaction references in one calm, revisitable view; it refuses anonymous KPI tiles.
OWN-WORLD: High-contrast neutral base: white surfaces (#FFFFFF) sit on a cool-gray canvas (#F3F4F6); near-black (#111111) leads text, actions, and selection; crisp gray borders (#E5E7EB) structure the interface. Vibrant blue (#2563EB) marks Revenue; muted gray (#E5E7EB) marks inactive Sales bars, with a subtle blue (#3B82F6) gradient on hover. Soft green marks positive growth and Completed, pale yellow marks Pending, and gray marks Refunded. Keep colors localized and all states explicitly labeled. Retain Manrope and Segoe UI.
STORY: Store managers scan revenue, compare months, and connect activity to a named customer and existing transaction ID; status stays explicitly labeled.
FIRST VIEWPORT: At 1440×900, retain the 248px sidebar and sticky 69px search/actions bar. On Dashboard, start directly with the large greeting and Download report action, then a spacious four-KPI panel with oversized values and thin internal dividers, a 70:30 revenue/sales chart row, and recent transactions. Keep customer email and the existing TX ID as subdued metadata.
FORM: Existing merchant-index dashboard composition with the user-directed neutral base and localized data/status color override; code-led; original direction seed:201558c8785c83fb.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
