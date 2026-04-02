/**
 * Dashboard-specific API utilities.
 * Fetches raw survey responses for grant summary calculations
 * and duplicate detection. Uses the same Apps Script GET endpoint.
 */

const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL || '';

/**
 * Fetch raw survey responses from the Apps Script endpoint.
 * Returns an array of row objects with all columns.
 */
export async function fetchRawResponses() {
  if (!APPS_SCRIPT_URL) {
    throw new Error('Apps Script URL not configured');
  }

  const url = new URL(APPS_SCRIPT_URL);
  url.searchParams.set('tab', 'survey');

  const response = await fetch(url.toString(), {
    method: 'GET',
    redirect: 'follow',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch raw responses: ${response.status}`);
  }

  const result = await response.json();
  const rows = result.data || [];

  // Normalize URL-encoded workshop names (e.g. "Art%20Therapy" → "Art Therapy")
  return rows.map((r) => ({
    ...r,
    workshopName: decodeURIComponent(r.workshopName || '').trim(),
  }));
}

/**
 * Detect potential duplicate submissions.
 * Matches: identical Workshop + Date + Gender + Q1-Q9 scores within 60-second window.
 */
export function detectDuplicates(rows) {
  const duplicates = [];
  const sorted = [...rows].sort((a, b) => {
    const tA = new Date(a.timestamp || 0).getTime();
    const tB = new Date(b.timestamp || 0).getTime();
    return tA - tB;
  });

  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length; j++) {
      const a = sorted[i];
      const b = sorted[j];

      const tA = new Date(a.timestamp || 0).getTime();
      const tB = new Date(b.timestamp || 0).getTime();

      // Beyond 60-second window, stop checking this pair
      if (tB - tA > 60000) break;

      // Check matching fields
      const sameWorkshop = String(a.workshopName || '') === String(b.workshopName || '');
      const sameDate = String(a.workshopDate || '') === String(b.workshopDate || '');
      const sameGender = String(a.gender || '') === String(b.gender || '');

      let sameScores = true;
      for (let q = 1; q <= 9; q++) {
        if (Number(a[`q${q}`]) !== Number(b[`q${q}`])) {
          sameScores = false;
          break;
        }
      }

      if (sameWorkshop && sameDate && sameGender && sameScores) {
        if (!duplicates.includes(i)) duplicates.push(i);
        if (!duplicates.includes(j)) duplicates.push(j);
      }
    }
  }

  return duplicates.length > 0
    ? { found: true, count: duplicates.length, indices: duplicates }
    : { found: false, count: 0, indices: [] };
}

/**
 * Compute per-question stats from raw data, optionally filtered by workshop.
 * Returns: { questionKey: { avg, count, pctSixPlus } }
 */
export function computeQuestionStats(rows, workshopFilter = null) {
  let filtered = rows;
  if (workshopFilter) {
    filtered = rows.filter((r) =>
      String(r.workshopName || '').toLowerCase().includes(workshopFilter.toLowerCase())
    );
  }

  const stats = {};
  const questionLabels = [
    'Q1: Overall Experience',
    'Q2: Motivation',
    'Q3: Positive Impact',
    'Q4: Connected to Others',
    'Q5: Reduced Stress/Isolation',
    'Q6: Felt Safe & Welcomed',
    'Q7: Satisfaction',
    'Q8: More Supported',
    'Q9: Likely to Recommend',
  ];

  questionLabels.forEach((label, idx) => {
    const qKey = `q${idx + 1}`;
    let sum = 0;
    let count = 0;
    let sixPlusCount = 0;

    filtered.forEach((row) => {
      const val = Number(row[qKey]);
      if (val >= 1 && val <= 7) {
        sum += val;
        count++;
        if (val >= 6) sixPlusCount++;
      }
    });

    stats[label] = {
      avg: count > 0 ? Math.round((sum / count) * 10) / 10 : 0,
      count,
      pctSixPlus: count > 0 ? Math.round((sixPlusCount / count) * 100) : 0,
    };
  });

  return stats;
}

/**
 * Enrich improvement comments with participant average score and gender.
 */
export function enrichComments(rows, workshopFilter = null) {
  let filtered = rows;
  if (workshopFilter) {
    filtered = rows.filter((r) =>
      String(r.workshopName || '').toLowerCase().includes(workshopFilter.toLowerCase())
    );
  }

  return filtered
    .filter((r) => r.improvement && String(r.improvement).trim() !== '')
    .map((r) => {
      const scores = [];
      for (let q = 1; q <= 9; q++) {
        const val = Number(r[`q${q}`]);
        if (val >= 1 && val <= 7) scores.push(val);
      }
      const avgScore = scores.length > 0
        ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10
        : null;

      return {
        text: String(r.improvement),
        workshop: String(r.workshopName || 'Unspecified'),
        date: String(r.workshopDate || r.timestamp || '').substring(0, 10),
        avgScore,
        gender: String(r.gender || ''),
        showGender: String(r.gender || '').toLowerCase() !== 'prefer not to say',
      };
    });
}

/**
 * Compute workshop-level breakdown for grant summary.
 */
export function computeWorkshopBreakdown(rows) {
  const questionLabels = [
    'Q1: Overall Experience',
    'Q2: Motivation',
    'Q3: Positive Impact',
    'Q4: Connected to Others',
    'Q5: Reduced Stress/Isolation',
    'Q6: Felt Safe & Welcomed',
    'Q7: Satisfaction',
    'Q8: More Supported',
    'Q9: Likely to Recommend',
  ];

  const groups = {};
  rows.forEach((r) => {
    const w = String(r.workshopName || 'Unspecified');
    const d = String(r.workshopDate || r.timestamp || '').substring(0, 10);
    const key = `${w}|${d}`;
    if (!groups[key]) {
      groups[key] = { workshop: w, date: d, rows: [] };
    }
    groups[key].rows.push(r);
  });

  return Object.values(groups).map((g) => {
    const qAvgs = {};
    questionLabels.forEach((label, idx) => {
      const qKey = `q${idx + 1}`;
      let sum = 0;
      let count = 0;
      g.rows.forEach((r) => {
        const val = Number(r[qKey]);
        if (val >= 1 && val <= 7) { sum += val; count++; }
      });
      qAvgs[label] = count > 0 ? Math.round((sum / count) * 10) / 10 : 0;
    });

    const entries = Object.entries(qAvgs).filter(([, v]) => v > 0);
    const topStrength = entries.length > 0
      ? entries.reduce((a, b) => (a[1] >= b[1] ? a : b))[0]
      : null;
    const areaForGrowth = entries.length > 0
      ? entries.reduce((a, b) => (a[1] <= b[1] ? a : b))[0]
      : null;

    const allScores = entries.map(([, v]) => v);
    const avgScore = allScores.length > 0
      ? Math.round((allScores.reduce((a, b) => a + b, 0) / allScores.length) * 10) / 10
      : 0;

    return {
      workshop: g.workshop,
      date: g.date,
      responses: g.rows.length,
      avgScore,
      topStrength,
      areaForGrowth,
    };
  }).sort((a, b) => a.date.localeCompare(b.date));
}
