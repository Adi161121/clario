# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Small business owners and store managers use Clario to track daily sales, monitor revenue trends, and manage recent transactions.

## Product Purpose

Clario gives store managers a fast, single view of revenue, sales trends, and recent orders so they can make quick decisions without digging through spreadsheets. Success means making complex daily data immediately understandable and actionable.

## Positioning

Clario's distinctive value is a clean, distraction-free interface for daily store operations. It prioritizes a fast overview while keeping the important transactional details close at hand.

## Operating Context

The interface is used to review store activity across dashboard, analytics, and transactions views. It supports desktop and mobile layouts and currently uses local mock data rather than live business systems.

## Capabilities and Constraints

- Dashboard KPIs cover revenue, orders, users, and growth.
- Charts support selectable date ranges.
- The transactions view supports search and CSV export for the currently visible results.
- The current implementation uses React, TypeScript, Vite, Recharts, and Lucide React.
- Do not change the existing data models or introduce heavy external UI libraries.
- Authentication and backend integration are not currently configured.

## Brand Commitments

- Keep the minimal high-contrast foundation: white surfaces, a cool-gray (#F3F4F6) app canvas, near-black (#111111) text and primary actions, and crisp gray (#E5E7EB) borders.
- Keep Revenue vibrant blue (#2563EB). Use muted gray (#E5E7EB) for inactive Sales bars and a subtle blue (#3B82F6) gradient for the hovered bar. Use soft green pills for positive growth and Completed, pale yellow pills for Pending, and gray pills for Refunded; keep labels explicit and do not spread these accents beyond charts and state indicators.
- Preserve the existing font choices and component structures.
- Keep the interface fully responsive and accessible, including good contrast and semantic HTML.

## Evidence on Hand

- The dashboard, analytics, and transactions implementations provide the incumbent interface and data behavior.
- The mock data and date-range datasets are in `src/data/mockData.ts`.

## Product Principles

- Make the most important store metrics visible without clutter.
- Prefer scanable summaries over dense detail.
- Keep transaction workflows fast and predictable.
- Preserve the incumbent component structure unless a confirmed redesign changes it.
