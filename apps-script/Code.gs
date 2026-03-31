/**
 * UPD Workshop Survey — Google Apps Script Backend
 *
 * Deployment:
 * 1. Create a new Google Sheet with two tabs: "survey_responses" and "contact_optins"
 * 2. Extensions > Apps Script > paste this code
 * 3. Deploy > New deployment > Web app > Execute as: Me, Access: Anyone
 * 4. Copy the URL and set it as VITE_APPS_SCRIPT_URL in your .env.local
 *
 * Tab: survey_responses
 * Columns: timestamp, workshop, workshopDate, gender, firstTime, q1, q2, q3, q4, q5, q6, q7, q8, q9, comment
 *
 * Tab: contact_optins
 * Columns: timestamp, name, email, phone, mailingList, videoTestimonial
 */

var QUESTION_LABELS = [
  'Q1: Overall Experience',
  'Q2: Motivation',
  'Q3: Positive Impact',
  'Q4: Connected to Others',
  'Q5: Reduced Stress/Isolation',
  'Q6: Felt Safe & Welcomed',
  'Q7: Satisfaction',
  'Q8: More Supported',
  'Q9: Likely to Recommend'
];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var tab = data.tab || 'survey_responses';
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(tab);

    if (!sheet) {
      return ContentService
        .createTextOutput(JSON.stringify({ error: 'Tab not found: ' + tab }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];

    if (!headers[0] || headers[0] === '') {
      var keys = Object.keys(data).filter(function(k) { return k !== 'tab'; });
      sheet.getRange(1, 1, 1, keys.length).setValues([keys]);
      headers = keys;
    }

    var row = headers.map(function(header) {
      return data[header] !== undefined ? data[header] : '';
    });

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * doGet() — Read data back from sheets
 *
 * Query params:
 *   ?tab=survey_responses — raw rows
 *   ?tab=contact_optins — raw rows
 *   ?tab=summary — aggregated dashboard data
 *   &workshop=Art+Therapy — optional filter
 */
function doGet(e) {
  try {
    var tab = (e.parameter && e.parameter.tab) || 'survey_responses';
    var workshopFilter = (e.parameter && e.parameter.workshop) || null;

    if (tab === 'summary') {
      return buildSummary(workshopFilter);
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(tab);

    if (!sheet) {
      return ContentService
        .createTextOutput(JSON.stringify({ error: 'Tab not found: ' + tab }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var dataRange = sheet.getDataRange();
    var values = dataRange.getValues();

    if (values.length < 2) {
      return ContentService
        .createTextOutput(JSON.stringify({ data: [], count: 0 }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var headers = values[0];
    var rows = values.slice(1).map(function(row) {
      var obj = {};
      headers.forEach(function(header, i) {
        obj[header] = row[i];
      });
      return obj;
    });

    if (workshopFilter) {
      rows = rows.filter(function(row) {
        return Object.values(row).some(function(val) {
          return String(val).toLowerCase().indexOf(workshopFilter.toLowerCase()) !== -1;
        });
      });
    }

    return ContentService
      .createTextOutput(JSON.stringify({ data: rows, count: rows.length }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function buildSummary(workshopFilter) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var surveySheet = ss.getSheetByName('survey_responses');
  var contactSheet = ss.getSheetByName('contact_optins');

  // Parse survey data
  var surveyRows = [];
  if (surveySheet && surveySheet.getLastRow() > 1) {
    var sData = surveySheet.getDataRange().getValues();
    var sHeaders = sData[0];
    surveyRows = sData.slice(1).map(function(row) {
      var obj = {};
      sHeaders.forEach(function(h, i) { obj[h] = row[i]; });
      return obj;
    });
  }

  // Apply workshop filter
  if (workshopFilter) {
    surveyRows = surveyRows.filter(function(r) {
      return String(r.workshop || '').toLowerCase().indexOf(workshopFilter.toLowerCase()) !== -1;
    });
  }

  // Parse contact data
  var contactRows = [];
  if (contactSheet && contactSheet.getLastRow() > 1) {
    var cData = contactSheet.getDataRange().getValues();
    var cHeaders = cData[0];
    contactRows = cData.slice(1).map(function(row) {
      var obj = {};
      cHeaders.forEach(function(h, i) { obj[h] = row[i]; });
      return obj;
    });
  }

  var totalResponses = surveyRows.length;

  // Question averages
  var qSums = [0,0,0,0,0,0,0,0,0];
  var qCounts = [0,0,0,0,0,0,0,0,0];
  surveyRows.forEach(function(r) {
    for (var i = 1; i <= 9; i++) {
      var val = Number(r['q' + i]);
      if (val >= 1 && val <= 7) {
        qSums[i-1] += val;
        qCounts[i-1]++;
      }
    }
  });

  var questionAverages = {};
  var totalSum = 0;
  var totalCount = 0;
  QUESTION_LABELS.forEach(function(label, i) {
    var avg = qCounts[i] > 0 ? Math.round((qSums[i] / qCounts[i]) * 10) / 10 : 0;
    questionAverages[label] = avg;
    totalSum += qSums[i];
    totalCount += qCounts[i];
  });

  var overallAverage = totalCount > 0 ? Math.round((totalSum / totalCount) * 10) / 10 : 0;

  // Gender breakdown
  var genderBreakdown = {};
  surveyRows.forEach(function(r) {
    var g = String(r.gender || 'Unknown');
    genderBreakdown[g] = (genderBreakdown[g] || 0) + 1;
  });

  // First-time breakdown
  var firstTimeBreakdown = { yes: 0, no: 0 };
  surveyRows.forEach(function(r) {
    var ft = String(r.firstTime || '').toLowerCase();
    if (ft === 'yes') firstTimeBreakdown.yes++;
    else if (ft === 'no') firstTimeBreakdown.no++;
  });

  // Unique workshops
  var workshopSet = {};
  surveyRows.forEach(function(r) {
    var w = String(r.workshop || 'Unspecified');
    if (w) workshopSet[w] = true;
  });
  var workshops = Object.keys(workshopSet).sort();

  // Workshop trend (grouped by workshop + date)
  var trendMap = {};
  surveyRows.forEach(function(r) {
    var w = String(r.workshop || 'Unspecified');
    var d = String(r.workshopDate || r.timestamp || '').substring(0, 10);
    var key = w + '|' + d;
    if (!trendMap[key]) {
      trendMap[key] = { workshopName: w, workshopDate: d, scores: [], firstTimeCount: 0 };
    }
    var rowScores = [];
    for (var i = 1; i <= 9; i++) {
      var val = Number(r['q' + i]);
      if (val >= 1 && val <= 7) rowScores.push(val);
    }
    if (rowScores.length > 0) {
      var rowAvg = rowScores.reduce(function(a, b) { return a + b; }, 0) / rowScores.length;
      trendMap[key].scores.push(rowAvg);
    }
    if (String(r.firstTime || '').toLowerCase() === 'yes') {
      trendMap[key].firstTimeCount++;
    }
  });

  var workshopTrend = Object.keys(trendMap).map(function(key) {
    var t = trendMap[key];
    var avg = t.scores.length > 0
      ? Math.round((t.scores.reduce(function(a, b) { return a + b; }, 0) / t.scores.length) * 10) / 10
      : 0;
    return {
      workshopName: t.workshopName,
      workshopDate: t.workshopDate,
      avgScore: avg,
      responseCount: t.scores.length,
      firstTimeCount: t.firstTimeCount
    };
  }).sort(function(a, b) {
    return a.workshopDate < b.workshopDate ? -1 : 1;
  });

  // Improvement comments
  var improvements = surveyRows
    .filter(function(r) { return r.comment && String(r.comment).trim() !== ''; })
    .map(function(r) {
      return {
        workshop: String(r.workshop || 'Unspecified'),
        date: String(r.workshopDate || r.timestamp || '').substring(0, 10),
        text: String(r.comment)
      };
    });

  // Contact opt-in counts
  var optinCount = contactRows.length;
  var videoInterestCount = contactRows.filter(function(r) {
    return r.videoTestimonial === true || String(r.videoTestimonial).toLowerCase() === 'true';
  }).length;

  var summary = {
    totalResponses: totalResponses,
    workshops: workshops,
    overallAverage: overallAverage,
    questionAverages: questionAverages,
    genderBreakdown: genderBreakdown,
    firstTimeBreakdown: firstTimeBreakdown,
    workshopTrend: workshopTrend,
    improvements: improvements,
    optinCount: optinCount,
    videoInterestCount: videoInterestCount
  };

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'success', summary: summary }))
    .setMimeType(ContentService.MimeType.JSON);
}
