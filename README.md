# TRACEPOINT: Digital Intelligence & OSINT Investigation Platform

Phase 1 frontend for CSCI426: Advanced Web Programming. TRACEPOINT is an investigation management workspace: create cases, add targets, review **simulated** findings, collect evidence, explore relationships, follow a timeline and export reports.

> All data is fictional demonstration data. No real OSINT searches are performed, and there is no backend or database in this phase.

## Main features
- Landing page with validated contact form
- Simulated authentication (localStorage). Demo account: `demo@tracepoint.example` / `Demo1234`
- Dashboard with stats, Recharts activity chart, recent items and quick actions
- Investigations: search, filter, sort, create, edit, delete
- Investigation details: add targets, simulated analysis, save findings as evidence
- Evidence Library: search, filters, add, edit notes, delete, confidence indicators
- Relationship Explorer (React Flow): drag, zoom, click for details
- Timeline with investigation and activity filters
- Reports: generate, preview, export PDF, delete
- Settings: profile, dark/light theme, notification preferences
- Responsive layout with collapsible sidebar and mobile drawer

## Technologies
React 19, Vite, Tailwind CSS 3, React Router DOM, Lucide React, Recharts, React Flow, jsPDF, localStorage.

## Installation
```bash
npm install
npm run dev      # development server
npm run build    # production build
npm run preview  # preview the build
```

## Project structure
`src/pages` (screens), `src/components` (common, layout, dashboard, investigations, evidence), `src/context` (shared state), `src/data` (mock data), `src/utils` (formatting, simulated analysis, PDF), `src/hooks`.

## Preparing for a backend
All reads and writes go through `src/context/AppContext.jsx`. To add a real API later, replace its localStorage-backed state with API calls; pages need no changes.

## Screenshots
<img width="1902" height="930" alt="image" src="https://github.com/user-attachments/assets/6e107c43-6df5-4b1d-94eb-562021f21456" />
<img width="1168" height="920" alt="image" src="https://github.com/user-attachments/assets/46f8dcb7-babe-4910-bd2c-0e93c8df4e8e" />


## Deployment
Vercel: import the repository (framework preset Vite). `vercel.json` handles client-side routes.
Live link: _placeholder_


## Suggested manual test checklist

- [ ] Install dependencies and start the Vite development server.
- [ ] Register a demo user, sign out, and sign in again.
- [ ] Create, edit, search, filter, and delete an investigation.
- [ ] Add targets of supported types and confirm the simulated findings are labeled as simulated.
- [ ] Save a finding as evidence, edit its notes, filter the library, and delete a test record.
- [ ] Open the relationship graph, change the investigation filter, select a node, and test zoom and drag controls.
- [ ] Check timeline filters and generate, preview, and export a PDF report.
- [ ] Change the theme and notification preferences, then refresh to verify local persistence.
- [ ] Check responsive behavior at desktop and mobile widths.

### Investigation persistence after refresh

**Passed on 2026-12-09** in Chrome using the local Vite development server at revision `56a3113`.

1. Sign in with the demo account and open Investigations.
2. Create an active Domain investigation with a distinctive name and description. Note the ID on its card.
3. Refresh the Investigations page in the same tab and compare the card with the original.

The test case `QA refresh check 2026-12-09` appeared exactly once after reload. Its ID (`INV-006`), name, description, type (`Domain`), and status (`Active`) all matched the values shown before reload.
