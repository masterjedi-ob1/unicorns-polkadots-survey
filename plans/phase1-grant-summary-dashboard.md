# Phase 1: UPD Admin Dashboard Enhancement — Grant-Ready Impact Summary

## CONTEXT

You are enhancing the Unicorns & Polka Dots (UPD) Workshop Satisfaction Survey admin dashboard. The app is a React/Vite/Tailwind SPA deployed on Vercel.

**Production app:** `https://unicorns-polkadots-survey.vercel.app`
**Routes:** `#/` (survey), `#/print` (hard copy), `#/admin` (dashboard), `#/qr` (QR generator)
**Backend:** Google Apps Script → Google Sheets (GET endpoint returns JSON with survey data)
**GitHub:** `https://github.com/masterjedi-ob1/unicorns-polkadots-survey`
**Project path:** `c:\Users\admin\Projects\client-work\unicorns-polkadots\unicorns-polkadots-survey`
**Spreadsheet:** `https://docs.google.com/spreadsheets/d/1Yfn_xUN2pEDJqxMcFGMKz6yybncgUiDjahMOw-XDchA/edit`

### Current Data State
- **44 survey responses** in the `survey_responses` tab (Art Therapy 3/21/26 workshop data)
- **Contact opt-ins** in separate `contact_optins` tab (no shared keys — 42 CFR Part 2 privacy architecture)
- Joe is actively backfilling ~15 handwritten Networking workshop surveys via the QR code entry flow
- **KNOWN ISSUE:** Some survey submissions may be getting counted twice. DO NOT modify or deduplicate the existing Art Therapy 3/21/26 data set. Joe is aware and accepts the current data volume for early-stage reporting. The QA investigation is separate work — just note it in the admin UI if you detect potential duplicates (e.g., identical timestamps within 5 seconds).

### Who This Is For (Joe's exact words from today 3/30/26)
- **Board members** — pressing Joe for results right now
- **Potential donors/investors** — Joe has someone he wants to send it to today
- **Recovery Council** — wants individual comments shared with workshop instructors
- **Workshop instructors** — comments serve as testimonials they can reference

### Google Sheet Column Structure (survey_responses tab — DO NOT MODIFY)
| Col | Header | Content |
|-----|--------|---------|
| A | Timestamp | Auto-generated |
| B | Workshop Name | e.g., "Art Therapy" |
| C | Workshop Date | e.g., "2026-03-21" |
| D | Gender | Male / Female / Prefer not to say |
| E | Q1: Overall Experience | 1-7 scale |
| F | Q2: Motivation | 1-7 scale |
| G | Q3: Positive Impact | 1-7 scale |
| H | Q4: Connected | 1-7 scale |
| I | Q5: Stress/Isolation Reduction | 1-7 scale |
| J | Q6: Safe/Respected/Welcomed | 1-7 scale |
| K | Q7: Satisfaction | 1-7 scale |
| L | Q8: Supported | 1-7 scale |
| M | Q9: Recommend | 1-7 scale |
| N | Average Score | Computed |
| O | Improvement Suggestions | Free text (optional) |
| P | First Time (Y/N) | Y or N |

---

## REQUIREMENTS

### Requirement 1: Relabel Question Names for Board/Investor Readability

The current admin dashboard displays questions as "Q1", "Q2", etc. Joe specifically asked: *"I assume we are changing the labels for the survey as we discussed correct? So they are meaningful to investors, board, etc.?"*

Replace technical labels everywhere in the dashboard (charts, score cards, tables, tooltips) with these human-readable names:

| Current Label | New Label (Board-Friendly) |
|---|---|
| Q1: Overall Experience | Overall Workshop Experience |
| Q2: Motivation | Recovery Motivation |
| Q3: Positive Impact | Positive Recovery Impact |
| Q4: Connected | Community Connection |
| Q5: Stress/Isolation Reduction | Stress & Isolation Relief |
| Q6: Safe/Respected/Welcomed | Safety & Belonging |
| Q7: Satisfaction | Overall Satisfaction |
| Q8: Supported | Recovery Support |
| Q9: Recommend | Likelihood to Recommend |

These labels should be defined in a single constant/config object (e.g., `QUESTION_LABELS`) so they can be updated in one place. The raw Google Sheet column headers stay unchanged.

### Requirement 2: Individual Comments Section (Testimonial-Ready)

Joe said: *"I do want to see the individual comments from those folks who added comments as I want to share those with each workshop instructor and recovery council member. The comments themselves can serve as testimonials we can save."*

Build or enhance the Improvement Suggestions / Comments section:

1. **Display all comments** from the current dataset, grouped by workshop name
2. **Each comment card** should show:
   - The comment text (prominently displayed — this is a testimonial)
   - Workshop name and date
   - The participant's average satisfaction score for context (e.g., "Avg Score: 6.4/7")
   - Gender only if "Prefer not to say" was NOT selected (respect privacy defaults)
3. **"Print Comments" button** — generates a clean, printable view Joe can hand to workshop instructors. Use CSS `@media print`. Format:
   - UPD purple header: "Participant Feedback — [Workshop Name]"
   - Each comment as a styled quote card
   - No UI chrome (no nav, no filters) in print output
4. **"Copy All Comments" button** — copies all visible comments as plain text to clipboard (Joe may paste into emails to instructors)
5. **Filter by workshop** — use the existing WorkshopFilter dropdown
6. **Empty state:** If a workshop has no comments, show "No written feedback received for this workshop"

### Requirement 3: Grant-Ready Impact Summary Tab (T1)

Add a "Grant Summary" tab/view to the admin dashboard that computes and displays:

**Top-Level KPI Cards (large, prominent):**
- Total Participants Surveyed: [count]
- Overall Satisfaction Score: [avg of all Q7 scores] / 7
- Recovery Impact Score: [avg of Q2+Q3+Q8] / 7
- Community Connection Score: [avg of Q4+Q5+Q6] / 7
- First-Time Participant Rate: [% of Y in First Time column]
- Returning Participant Rate: [% of N in First Time column]
- Likelihood to Recommend: [avg Q9] / 7
- Workshops Covered: [distinct Workshop Name count]

**Score Summary Table:**
| Outcome Area | Avg Score | Rating | % Scoring 6+ |
|---|---|---|---|
| Overall Workshop Experience | X.X / 7 | Excellent/Good/Fair | XX% |
| Recovery Motivation | X.X / 7 | ... | XX% |
| ... (all 9 relabeled questions) | | | |

Rating logic:
- 6.0–7.0 = "Excellent" (green badge)
- 5.0–5.9 = "Good" (amber badge)
- 4.0–4.9 = "Fair" (orange badge)
- Below 4.0 = "Needs Attention" (red badge)

**Workshop Breakdown Table:**
| Workshop | Date | Responses | Avg Score | Top Strength | Area for Growth |
|---|---|---|---|---|---|

"Top Strength" = highest-scoring question for that workshop.
"Area for Growth" = lowest-scoring question (use the new human-readable labels).

**Print/Export:** Include a "Print Grant Summary" button that generates a clean, branded PDF-style print view:
- UPD purple header with tagline "Changing the Narrative on Addiction & Recovery"
- All KPI cards and tables formatted for 8.5" x 11" letter
- Footer: "Unicorns & Polka Dots | 34367 Heatherwood Ave., Avon, OH 44011 | EIN# 41-2903235"
- No dashboard chrome (no navigation, no filters) in print output

### Requirement 4: Dashboard Navigation Enhancement

The admin dashboard currently shows everything on one scrollable page. Restructure into a tabbed navigation:

**Tabs:**
1. **Overview** — Current dashboard content (score cards, question scores bar chart, workshop trend line, gender breakdown, first-time vs returning donuts)
2. **Grant Summary** — The new T1 view from Requirement 3
3. **Participant Feedback** — The enhanced comments/testimonials section from Requirement 2

Tab styling: UPD purple active state, teal hover, clean white inactive. Keep the workshop filter dropdown visible across all tabs. Mobile-responsive — tabs should stack or become a dropdown on small screens.

### Requirement 5: Duplicate Detection Warning (QA Support)

Add a subtle, non-blocking indicator to the Overview tab:

- Scan survey responses for potential duplicates: entries with identical Workshop Name + Workshop Date + Gender + matching Q1-Q9 scores within a 60-second timestamp window
- If found, show a small amber info banner: "Note: [X] responses may be duplicates (identical scores within 60 seconds). Data has not been modified."
- This is informational only — DO NOT filter, remove, or modify any data
- Include a small "?" tooltip explaining: "This can happen if a participant accidentally submits twice. Contact your administrator if you'd like these reviewed."

---

## TECHNICAL CONSTRAINTS

1. **DO NOT modify** `apps-script/Code.gs` or any backend code
2. **DO NOT modify** the Google Sheet structure, formulas, or any existing data rows
3. **DO NOT modify** the survey flow components (`LandingScreen.jsx`, `GenderSelect.jsx`, `SurveyQuestion.jsx`, `CommentScreen.jsx`, `FirstTimeQuestion.jsx`, `ThankYou.jsx`, `ContactOptIn.jsx`, `Confirmation.jsx`)
4. **DO NOT modify** `src/utils/api.js` or `src/hooks/useSurveySubmit.js`
5. **DO NOT modify** the `#/print` or `#/qr` routes
6. All new views must consume data from the **existing** Apps Script GET endpoint
7. All computation is **client-side only** — aggregate, group, filter in React
8. Use the existing Recharts library for any new charts
9. Maintain UPD brand tokens: Purple `#5B2E91`, Light Purple `#7B4FB3`, Teal `#5AB9D4`, Light Teal `#88D4E8`
10. Joe's target score threshold remains **6.0/7** — use this as the reference line in bar charts

---

## BRAND & DESIGN

- **Palette:** Purple `#5B2E91` (primary), `#7B4FB3` (light purple), Teal `#5AB9D4` (accent), `#88D4E8` (light teal)
- **Tagline:** "Changing the Narrative on Addiction & Recovery"
- **Address:** 34367 Heatherwood Ave., Avon, OH 44011
- **EIN:** 41-2903235
- **Contact:** joebrady.upd@gmail.com | unicorns-polkadots.org
- **Tone:** Warm, professional, recovery-positive. This dashboard may be seen by donors writing checks and board members making governance decisions. It needs to look polished and credible — not like a dev prototype.
- **Typography:** Match the existing app's font stack (Segoe UI / system)
- **Print views:** Must look professional enough to hand directly to a donor or board member. Think annual report quality, not admin panel.

---

## DEFINITION OF DONE

Before returning control:

1. ✅ Admin dashboard loads at `#/admin` with tabbed navigation (Overview, Grant Summary, Participant Feedback)
2. ✅ All question labels throughout the dashboard use the new board-friendly names (not Q1, Q2, etc.)
3. ✅ Grant Summary tab displays all KPI cards, score summary table, and workshop breakdown table with real data from the 44 entries
4. ✅ Grant Summary "Print" button produces a clean, branded 8.5x11 output with no dashboard chrome
5. ✅ Participant Feedback tab shows individual comments grouped by workshop with avg score context
6. ✅ Participant Feedback "Print Comments" button produces instructor-ready printable output
7. ✅ Participant Feedback "Copy All Comments" button copies formatted text to clipboard
8. ✅ Workshop filter works across all three tabs
9. ✅ Duplicate detection banner appears if duplicates are found (informational only, no data modification)
10. ✅ Mobile-responsive — all tabs and views render correctly on phone screens
11. ✅ No regressions to existing Overview charts, score cards, or functionality
12. ✅ `npm run build` completes without errors
13. ✅ Manual verification: open localhost, navigate all three tabs, test print on Grant Summary and Participant Feedback, test copy button, test workshop filter, verify data matches Google Sheet

**CRITICAL INSTRUCTION: Do not return control to me until you have met ALL requirements and the application is working end-to-end. Self-verify every phase. Use subagents liberally for parallel work. If something breaks, fix it. If a test fails, debug and resolve before moving on.**