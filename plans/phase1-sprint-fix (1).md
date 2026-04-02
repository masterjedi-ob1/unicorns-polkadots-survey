# Sprint Fix: Phase 1 Dashboard Refinements

## CONTEXT — What Was Already Built (Phase 1 Complete)

The following Phase 1 features are live at `https://unicorns-polkadots-survey.vercel.app/#/admin`:

**Completed and deployed (commits 58c5bd1, 3620cd4, ba33fca):**
- ✅ Tabbed navigation: Overview, Grant Summary, Participant Feedback
- ✅ Board-friendly question labels (question-labels.js config)
- ✅ Grant Summary tab with 8 KPI cards, score summary table, workshop breakdown
- ✅ Participant Feedback tab with comments grouped by workshop, print + copy buttons
- ✅ Duplicate detection warning banner (60-second window)
- ✅ Print CSS for Grant Summary and Feedback tabs
- ✅ Data fix: correct API tab name (`tab=survey`) and field keys (`workshopName`, `improvement`)

**DO NOT rebuild any of the above.** This sprint is targeted fixes only.

## WHAT THIS SPRINT FIXES

These fixes come directly from Joe Brady's 3/27/26 meeting (Gemini transcript) and his 3/30/26 email thread. I'm quoting Joe's exact words to be precise about intent.

---

### Fix 1: Question Labels — Use Actual Survey Questions (Not Abbreviated)

**Joe's exact words (3/27 transcript @ 07:06):**
> "You could actually almost put the question or maybe an abbreviated version of the question as that label instead of the label motivation or satisfaction"
> "if we could just put the actual question in there"

**Current state:** Labels say things like "Recovery Motivation" and "Community Connection"
**Joe wants:** Closer to the actual survey wording. Abbreviated but recognizable.

**Update `src/data/question-labels.js`** — replace current labels with these:

| Key | Current Label | New Label (Joe's preference) |
|-----|---|---|
| q1 | Overall Workshop Experience | How would you rate your overall experience? |
| q2 | Recovery Motivation | Motivation to continue my recovery journey |
| q3 | Positive Recovery Impact | Positive impact on my recovery |
| q4 | Community Connection | Feeling more connected to others in recovery |
| q5 | Stress & Isolation Relief | Helped reduce stress, isolation or anxiety |
| q6 | Safety & Belonging | Felt safe, respected and welcomed |
| q7 | Overall Satisfaction | How satisfied were you with this activity? |
| q8 | Recovery Support | Feel more supported in my recovery journey |
| q9 | Likelihood to Recommend | Likely to recommend U&PD to others in recovery |

These are abbreviated versions of the actual survey questions — recognizable to anyone who took the survey, meaningful to a funder who didn't.

**Important:** The labels will be longer now. The QuestionScores bar chart and GrantSummary score table need to handle wrapping gracefully. On the bar chart Y-axis, truncate with ellipsis at ~40 characters. In the score table, allow full width text wrapping.

---

### Fix 2: Workshop Name Normalization

**Root cause discovered in raw data:** Some entries have `workshopName: "Art%20Therapy"` (URL-encoded) while others have `workshopName: "Art Therapy"` (normal). This causes them to appear as separate workshops in the filter dropdown and workshop breakdown table.

**Fix in `src/utils/dashboard-api.js` → `fetchRawResponses()`:**
After fetching raw data, normalize all `workshopName` values:
```javascript
// After parsing the JSON response data array:
rows = rows.map(r => ({
  ...r,
  workshopName: decodeURIComponent(r.workshopName || '').trim()
}));
```

This is a read-only client-side normalization — it does NOT modify the Google Sheet. The raw data remains untouched.

---

### Fix 3: Contact Opt-In Screen Clarification

**Joe's exact words (3/27 transcript @ 12:19):**
> "I had three people ask me, 'What does that mean? That very last thing before you hit submit the survey.'"
> "I think I'd said to them, 'Well, it just means that you're uh we'll keep you on our mailing list kind of thing.'"

**File:** `src/screens/ContactOptIn.jsx`

**Current copy** (approximate): "Want to stay connected? Join our mailing list to hear about future workshops and events."

**Updated copy:** Change the heading and description text to be clearer:

Heading: "Stay in the Loop!"
Description: "Want to hear about future workshops and events? Add your info below and we'll keep you on our mailing list. This is completely separate from your anonymous survey — your name will never be connected to your responses."

Add a small note under the checkboxes:
"By providing your info, you're joining our workshop mailing list so we can invite you to future events."

**EXCEPTION TO "DO NOT MODIFY SURVEY SCREENS" RULE:** This is a copy-only change to the opt-in screen (not the survey questions). Joe explicitly requested it. The data structure, field names, and submission flow remain unchanged.

---

### Fix 4: Duplicate Count Visibility

**Joe's exact words (3/27 transcript @ 05:57):**
> "Even if it makes our numbers look better, I mean, we can always I don't care if we double it as long as the scores are good."

Joe accepts duplicates in early data but wants to know the real count. The current DuplicateWarning banner says "X responses may be duplicates" but the Dashboard needs to also show the *deduplicated* count for Joe's awareness.

**Enhance `src/components/admin/DuplicateWarning.jsx`:**
- Show both counts: "44 total responses (X may be duplicates from double-taps → ~Y unique participants estimated)"
- Keep amber banner, keep informational-only stance
- Add a small expandable section (click to reveal) that lists the duplicate pairs with timestamps so Joe can see exactly which ones doubled

**DO NOT deduplicate the data.** All views still use the full 44-entry dataset. This is visibility only.

---

### Fix 5: PDF Export Button (Real Download, Not Browser Print)

**Joe's exact words (3/27 transcript @ 17:18):**
> "Some people just want a PDF summary. That's what my top funders will say, 'Hey, just send me a PDF and show me the results.'"

**Current state:** "Print Grant Summary" button triggers `window.print()` which opens the browser print dialog. This is friction for Joe — he needs a one-click PDF.

**Two-pronged fix:**

**A) Rename buttons** to make the current functionality clearer:
- "Print Grant Summary" → "Print / Save as PDF" (with a small tooltip: "Use your browser's 'Save as PDF' option in the print dialog")
- "Print Comments" → "Print / Save as PDF"

**B) Add a "Copy Link" button** next to each print button that copies the direct URL to clipboard:
- Grant Summary: copies `https://unicorns-polkadots-survey.vercel.app/#/admin` (Grant Summary tab will be auto-selected if we add a URL param)
- This lets Joe email the link directly to funders who can view it live

**Note:** A true one-click PDF generation (html2pdf.js or similar) is Phase 2 scope. For this sprint, the print dialog with "Save as PDF" is sufficient — Joe just needs to know it's there.

---

## TECHNICAL CONSTRAINTS (Same as Phase 1)

1. **DO NOT modify** `apps-script/Code.gs` or any backend code
2. **DO NOT modify** Google Sheet structure or data
3. **DO NOT modify** `src/utils/api.js` or `src/hooks/useSurveySubmit.js`
4. **DO NOT modify** the `#/print` or `#/qr` routes
5. Fix 3 (opt-in copy) is the ONLY survey screen change — copy only, no structural changes
6. All other changes are admin dashboard components and utility functions only
7. Workshop name normalization is client-side read-only — no backend writes

## FILES TO MODIFY

| File | Fix | Change Type |
|---|---|---|
| `src/data/question-labels.js` | Fix 1 | Update label strings |
| `src/utils/dashboard-api.js` | Fix 2 | Add `decodeURIComponent` normalization after fetch |
| `src/screens/ContactOptIn.jsx` | Fix 3 | Copy text changes only |
| `src/components/admin/DuplicateWarning.jsx` | Fix 4 | Enhanced count display + expandable detail |
| `src/components/admin/GrantSummary.jsx` | Fix 5 | Rename print button, add copy-link |
| `src/components/admin/ParticipantFeedback.jsx` | Fix 5 | Rename print button, add copy-link |
| `src/components/admin/QuestionScores.jsx` | Fix 1 | Handle longer labels (Y-axis truncation) |

## DEFINITION OF DONE

1. ✅ All 9 question labels use abbreviated survey question wording (not single-word abstractions)
2. ✅ Bar chart Y-axis handles longer labels without layout breaking (truncate at ~40 chars)
3. ✅ "Art%20Therapy" and "Art Therapy" appear as single workshop in all views
4. ✅ Opt-in screen has clarified copy explaining it's a mailing list signup
5. ✅ Duplicate warning shows total count, estimated duplicate count, and expandable detail
6. ✅ Print buttons renamed to "Print / Save as PDF" with tooltip
7. ✅ Copy Link button on Grant Summary and Participant Feedback tabs
8. ✅ No regressions to Overview tab charts, score cards, or existing functionality
9. ✅ `npm run build` passes clean
10. ✅ Manual verification on localhost across all three tabs

**CRITICAL INSTRUCTION: Do not return control to me until you have met ALL requirements and the application is working end-to-end. Self-verify every phase. Use subagents liberally for parallel work. If something breaks, fix it. If a test fails, debug and resolve before moving on.**
