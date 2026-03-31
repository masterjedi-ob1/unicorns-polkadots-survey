# Claude Code Prompt: UPD Survey App — Polish Sprint

## Context
The survey app is functional. Data is flowing to Google Sheets. All 4 routes work (#/, #/print, #/admin, #/qr). This sprint is cosmetic polish only — no backend changes.

## Pre-Work: Read These Skills Before Writing Any Code

1. Read `/mnt/skills/user/ui-ux-pro-max/SKILL.md` — apply to all component styling
2. Read `/mnt/skills/user/kpi-dashboard-design/SKILL.md` — apply to the admin dashboard
3. Read `/mnt/skills/public/frontend-design/SKILL.md` — apply to overall design direction
4. Read `docs/brand-reference.md` in this project for UPD color tokens, fonts, and tone

If `docs/brand-reference.md` doesn't exist, use these brand tokens:
- Primary purple: `#5B2E91`
- Light purple: `#7B4FB3`
- Primary teal: `#5AB9D4`
- Light teal: `#88D4E8`
- Dark text: `#2D2D2D`
- Muted: `#6C757D`
- Background: `#F8F9FA`
- Fonts: Nunito (headings) + Source Sans 3 (body) — already in index.html via Google Fonts
- Tone: Warm, welcoming, non-clinical. People in recovery need to feel safe, not assessed.

---

## Task 1: Replace the Logo (CRITICAL)

The current `public/upd-logo.svg` is a placeholder. Replace it with a proper SVG recreation of the actual UPD logo:

**Logo description:**
- Purple unicorn silhouette (head/neck profile, facing left) inside a circle
- The unicorn is `#5B2E91` (dark purple)
- Circle background is a soft purple/lavender
- Small teal polka dot accents scattered around the circle
- Text wraps around the circle: "unicorns" on the left side curving up, "& Polka Dots" on the right side curving down
- Text color: "unicorns" in `#5B2E91` purple, "& Polka Dots" in `#5AB9D4` teal
- The text uses a casual, slightly playful font weight

**Create a clean SVG** that captures this design. It should render crisply at all sizes:
- Landing screen: 120px wide, centered
- Print header: 80px wide
- Admin dashboard header: 40px tall

Make sure all three components reference the logo correctly:
- `src/screens/LandingScreen.jsx` — centered above "Workshop Feedback"
- `src/components/PrintSurvey.jsx` — top-left of print header
- `src/components/admin/Dashboard.jsx` — left side of header bar

---

## Task 2: UI/UX Polish Pass (Survey Flow)

Apply the UI/UX Pro Max skill principles to elevate the survey screens beyond generic AI aesthetics. The current UI is functional but needs warmth and personality.

**LandingScreen.jsx:**
- Logo should feel prominent and inviting
- Add subtle background texture or soft gradient (not flat gray)
- "Start Survey" button should feel warm and encouraging, not corporate
- Consider a gentle entrance animation (fade-in or slide-up)

**GenderSelect.jsx:**
- The selected state (purple fill) looks good — keep it
- Add a subtle hover/focus state for accessibility
- Ensure the unselected buttons don't look clickable in a confusing way

**SurveyQuestion.jsx + LikertScale.jsx:**
- The 1-7 scale is solid. Polish:
  - Add a subtle scale animation on number selection
  - The progress bar gradient is good — keep the teal
  - Make sure the "Tap next or select again" hint is visible but not distracting
  - Question text should breathe — generous line height and margins

**FirstTimeQuestion.jsx:**
- Style consistently with GenderSelect
- The "One more thing" heading is warm — keep the tone

**CommentScreen.jsx:**
- "Your thoughts are valued" placeholder is perfect tone
- Make the text area feel inviting, not like a form field
- Submit button should feel like a satisfying conclusion

**ThankYouScreen.jsx:**
- The purple heart emoji is nice
- "Stay Connected" teal button looks good
- Add a subtle confetti or sparkle animation on arrival (lightweight, CSS-only)

**ContactOptIn.jsx:**
- "This is completely separate from your survey responses" — this copy is critical, keep it prominent
- Form fields should feel warm, rounded, generous padding
- Both checkboxes need clear labels

**ConfirmationScreen.jsx:**
- The sparkle emoji works
- "Done" should reset the survey cleanly

**Global polish:**
- Consistent border-radius across all cards/buttons (suggest 12-16px)
- Consistent shadow depth (soft, not harsh)
- Smooth transitions between screens (fade or slide, 200-300ms)
- Mobile viewport should feel spacious, not cramped

---

## Task 3: Admin Dashboard Design Upgrade

Apply the KPI Dashboard Design skill to `#/admin`. Current state: functional but basic. Joe will show this to funders.

**Header:**
- UPD logo (40px) + "Workshop Survey Dashboard" title
- Workshop filter dropdown right-aligned
- Purple gradient header matching the survey landing screen

**Score Cards Row:**
- 4 cards: Total Responses, Overall Average, Opt-In Count, First-Time %
- Each card: large number, small label, subtle icon or color accent
- Average score card: color-code green if ≥6.0 (Joe's target), amber if 5.0-5.9, red if <5.0

**Question Scores Chart (QuestionScores.jsx):**
- Horizontal bar chart — purple bars
- Add a vertical reference line at 6.0 labeled "Target"
- Show the score value at the end of each bar
- Shorten question labels for readability (e.g., "Overall Experience", "Motivation", "Positive Impact")

**Workshop Trend (WorkshopTrend.jsx):**
- Line chart with teal line and purple dots at data points
- X-axis: workshop dates
- Y-axis: average score (scale 1-7)
- Reference line at 6.0

**Gender Breakdown + First-Time Charts:**
- Side by side donut charts
- Gender: purple, teal, gray
- First-time: teal (yes), purple (returning)
- Center text showing total count

**Improvements List (ImprovementsList.jsx):**
- Scrollable card list
- Each card: workshop name badge + date + comment text
- Subtle left border in purple
- Max height with scroll, not full-page expansion

**Empty State:**
- When no data: friendly message "No survey data yet. Responses will appear here after your first workshop."
- Don't show broken/empty charts

**"Open Google Sheet" Button:**
- Bottom of dashboard
- Links to: `https://docs.google.com/spreadsheets/d/1Yfn_xUN2pEDJqxMcFGMKz6yybncgUiDjahMOw-XDchA/edit`
- Style as secondary/outline button

---

## Task 4: Print Survey Polish

**PrintSurvey.jsx** — review the `@media print` output:
- UPD logo top-left, "Workshop Feedback Survey" title top-right
- Clean grid of 1-7 bubbles for each of the 9 questions
- Gender checkboxes
- First-time yes/no checkboxes
- Improvement comment lined area
- Dashed line separator before tear-off section
- Tear-off: "✂ Tear off and hand to Joe if you'd like to stay connected"
- Contact fields: Name, Email, Phone, checkbox for mailing list, checkbox for video testimonial
- Footer: "Unicorns & Polka Dots | unicorns-polkadots.org | EIN# 41-2903235"
- Target: 8.5" × 11" single page

---

## Task 5: Verify and Build

After all polish is applied:
1. `npm run dev` — visually verify all 4 routes
2. Test survey flow end-to-end on mobile viewport (Chrome DevTools → toggle device toolbar → iPhone 12/13)
3. Test `#/print` → Ctrl+P → verify clean single-page output
4. Test `#/admin` with existing data in the Google Sheet
5. Test `#/qr` generates working QR code
6. `npm run build` — clean production build, zero errors/warnings
7. Report what was changed and any issues found

---

## DO NOT change:
- `src/utils/api.js` — backend integration is working, don't touch it
- `apps-script/Code.gs` — deployed and working
- `.env.local` — contains the live Apps Script URL
- The survey question wording in `src/data/questions.js` — these are Joe-approved
- The two-mode architecture (anonymous survey + separate opt-in)
