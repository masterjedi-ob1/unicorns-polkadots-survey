# Claude Code Prompt: UPD Survey App — Debug & Polish Sprint

## Three issues to fix before deployment. Handle in this order

---

## BUG 1: Google Sheet not receiving data (CRITICAL)

Survey submissions are not appearing in the Google Sheet after multiple attempts. The Apps Script URL is confirmed working:

```
https://script.google.com/macros/s/AKfycbyNc_jYcUNsjGFHprCEule98LZPN3aj95JjzEPx3WB2DMqJBglvA__I8tUOM7e2vyqyMw/exec
```

**Debug checklist — work through each one:**

1. **Verify `.env.local` exists** and contains:

   ```
   VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/AKfycbyNc_jYcUNsjGFHprCEule98LZPN3aj95JjzEPx3WB2DMqJBglvA__I8tUOM7e2vyqyMw/exec
   ```

2. **Check `src/utils/api.js`** — confirm it reads from `import.meta.env.VITE_APPS_SCRIPT_URL`. Log the URL to console to verify it's not undefined.

3. **CORS / redirect issue** — Google Apps Script deployed as a web app redirects POST requests through a 302. The `fetch()` call MUST use:

   ```javascript
   fetch(url, {
     method: 'POST',
     mode: 'no-cors',  // Apps Script requires this due to redirect behavior
     headers: {
       'Content-Type': 'text/plain',  // NOT application/json — Apps Script blocks CORS preflight on application/json
     },
     body: JSON.stringify(payload)
   });
   ```

   **This is the most likely cause.** If `api.js` uses `mode: 'cors'` or `Content-Type: 'application/json'`, the request silently fails due to CORS preflight rejection on the 302 redirect.

4. **Alternative approach if `no-cors` causes opaque response issues** — use the redirect-follow pattern:

   ```javascript
   fetch(url, {
     method: 'POST',
     redirect: 'follow',
     headers: {
       'Content-Type': 'text/plain',
     },
     body: JSON.stringify(payload)
   });
   ```

5. **Payload structure** — verify the JSON body matches what the Apps Script `doPost()` expects:

   ```json
   {
     "type": "survey",
     "workshopName": "Art Therapy",
     "workshopDate": "2026-03-21",
     "gender": "Male",
     "q1": 6, "q2": 5, "q3": 7, "q4": 6, "q5": 5, "q6": 7, "q7": 6, "q8": 7, "q9": 6,
     "improvement": "Test comment",
     "firstTime": true
   }
   ```

6. **Add a console.log test** — temporarily add logging in the submit handler:

   ```javascript
   console.log('Submitting to:', import.meta.env.VITE_APPS_SCRIPT_URL);
   console.log('Payload:', JSON.stringify(payload));
   ```

   Run `npm run dev`, submit a test survey, and check the browser console for errors.

7. **Test the endpoint directly** — create a quick test script or use the browser console:

   ```javascript
   fetch('https://script.google.com/macros/s/AKfycbyNc_jYcUNsjGFHprCEule98LZPN3aj95JjzEPx3WB2DMqJBglvA__I8tUOM7e2vyqyMw/exec', {
     method: 'POST',
     mode: 'no-cors',
     headers: { 'Content-Type': 'text/plain' },
     body: JSON.stringify({
       type: 'survey',
       workshopName: 'Debug Test',
       workshopDate: '2026-03-07',
       gender: 'Male',
       q1: 7, q2: 7, q3: 7, q4: 7, q5: 7, q6: 7, q7: 7, q8: 7, q9: 7,
       improvement: 'Debug test submission',
       firstTime: true
     })
   }).then(r => console.log('Response:', r)).catch(e => console.error('Error:', e));
   ```

**Fix the api.js file, then re-test. Do not move to Bug 2 until data successfully appears in the Google Sheet.**

---

## BUG 2: Admin dashboard spinning then blank white screen

The `#/admin` route shows a loading spinner, then goes to a blank white page.

**Debug checklist:**

1. **Check the `fetchSummary()` function in `api.js`** — the doGet request to Apps Script also has CORS implications. For GET requests, Apps Script handles CORS differently. Use:

   ```javascript
   export async function fetchSummary(workshop = null) {
     const url = new URL(import.meta.env.VITE_APPS_SCRIPT_URL);
     url.searchParams.set('tab', 'summary');
     if (workshop) url.searchParams.set('workshop', workshop);
     
     const response = await fetch(url.toString(), {
       method: 'GET',
       redirect: 'follow',
     });
     
     if (!response.ok) throw new Error('Failed to fetch dashboard data');
     return response.json();
   }
   ```

2. **Empty data handling** — if the Google Sheet has no data yet (because Bug 1 prevented writes), the summary endpoint returns:

   ```json
   { "status": "success", "summary": { "totalResponses": 0, "workshops": [] } }
   ```

   The Dashboard component must handle this gracefully — show an empty state message like "No survey data yet. Submit your first survey to see results here." instead of crashing or showing a blank screen.

3. **Lazy loading crash** — the admin route uses `React.lazy()`. If the chunk fails to load or errors during render, React's error boundary (or lack thereof) causes a white screen. Add an error boundary wrapper:

   ```jsx
   <Suspense fallback={<div>Loading dashboard...</div>}>
     <ErrorBoundary fallback={<div>Dashboard failed to load. Check console for errors.</div>}>
       <AdminPage />
     </ErrorBoundary>
   </Suspense>
   ```

   If there's no ErrorBoundary component, create a simple one.

4. **Console errors** — open browser DevTools console on the `#/admin` route and report any errors. Common causes: undefined data properties being accessed, Recharts failing on empty datasets, or the fetch promise rejecting silently.

**Fix the dashboard, then verify it renders with either real data (once Bug 1 is fixed) or gracefully with empty data.**

---

## BUG 3: UPD logo not appearing in the app

The logo file exists at `public/upd-logo.svg` (it's the placeholder Claude Code generated), but the actual UPD logo has been provided. The logo needs to:

1. **Appear on the Landing Screen** — centered above the "Workshop Feedback" heading
2. **Appear on the Print Survey** — in the header area of the printable hard copy
3. **Appear on the Admin Dashboard** — in the header bar

**Steps:**

1. Check the current `public/upd-logo.svg` — if it's a placeholder, it may be rendering but invisible or malformed.
2. Check LandingScreen.jsx — is it referencing `/upd-logo.svg` or a different path? Verify the `<img>` or SVG component has proper `width`, `height`, and `alt` attributes.
3. Make sure the logo renders at appropriate sizes:
   - Landing screen: ~120px wide, centered
   - Print header: ~80px wide, left-aligned
   - Admin dashboard header: ~40px tall, left-aligned
4. If the SVG path is wrong, fix it. The file should be at `public/upd-logo.svg` and referenced as `/upd-logo.svg` in JSX (Vite serves the public folder at root).

---

## POLISH: After all 3 bugs are fixed

Once the bugs are resolved, run through this quick polish pass:

1. **Run `npm run dev` and complete a full survey** — verify data hits Google Sheet
2. **Check `#/admin`** — verify dashboard renders with the test data
3. **Check `#/print`** — verify logo appears, layout is clean for 8.5x11
4. **Check `#/qr`** — verify QR code generates for Art Therapy + 2026-03-21
5. **Run `npm run build`** — verify clean production build, zero errors
6. **Report back** with: which bugs were fixed, what the root causes were, and whether all 4 routes now work correctly.

Do NOT deploy until all 3 bugs are confirmed fixed.
