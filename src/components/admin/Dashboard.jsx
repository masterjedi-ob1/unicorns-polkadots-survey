import { useState, useEffect } from 'react';
import { fetchSummary } from '../../utils/api.js';
import { fetchRawResponses, detectDuplicates, computeQuestionStats, enrichComments, computeWorkshopBreakdown } from '../../utils/dashboard-api.js';
import { TabNavigation } from './TabNavigation.jsx';
import { WorkshopFilter } from './WorkshopFilter.jsx';
import { ScoreCard } from './ScoreCard.jsx';
import { QuestionScores } from './QuestionScores.jsx';
import { WorkshopTrend } from './WorkshopTrend.jsx';
import { GenderBreakdown } from './GenderBreakdown.jsx';
import { FirstTimeChart } from './FirstTimeChart.jsx';
import { DuplicateWarning } from './DuplicateWarning.jsx';
import { GrantSummary } from './GrantSummary.jsx';
import { ParticipantFeedback } from './ParticipantFeedback.jsx';

const SHEET_URL = 'https://docs.google.com/spreadsheets/d/1Yfn_xUN2pEDJqxMcFGMKz6yybncgUiDjahMOw-XDchA/edit';

const EMPTY_SUMMARY = {
  totalResponses: 0,
  workshops: [],
  overallAverage: 0,
  questionAverages: {},
  genderBreakdown: {},
  firstTimeBreakdown: { yes: 0, no: 0 },
  workshopTrend: [],
  improvements: [],
  optinCount: 0,
  videoInterestCount: 0,
};

export function Dashboard() {
  const [summary, setSummary] = useState(EMPTY_SUMMARY);
  const [rawRows, setRawRows] = useState([]);
  const [workshopFilter, setWorkshopFilter] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [duplicateInfo, setDuplicateInfo] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    Promise.all([
      fetchSummary(workshopFilter || null),
      fetchRawResponses(),
    ])
      .then(([summaryRes, rawData]) => {
        if (cancelled) return;
        setSummary(summaryRes.summary || EMPTY_SUMMARY);
        setRawRows(rawData);
        setDuplicateInfo(detectDuplicates(rawData));
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
        setLoading(false);
      });

    return () => { cancelled = true; };
  }, [workshopFilter]);

  const ftBreakdown = summary.firstTimeBreakdown || { yes: 0, no: 0 };
  const firstTimeTotal = (ftBreakdown.yes || 0) + (ftBreakdown.no || 0);
  const firstTimePct = firstTimeTotal > 0
    ? Math.round((ftBreakdown.yes / firstTimeTotal) * 100)
    : 0;

  const avgColor = summary.overallAverage >= 6 ? '#22c55e'
    : summary.overallAverage >= 5 ? '#f59e0b' : '#ef4444';

  // Compute data for Grant Summary and Feedback tabs
  const questionStats = computeQuestionStats(rawRows, workshopFilter || null);
  const enrichedComments = enrichComments(rawRows, workshopFilter || null);
  const workshopBreakdown = computeWorkshopBreakdown(
    workshopFilter
      ? rawRows.filter((r) => String(r.workshopName || '').toLowerCase().includes(workshopFilter.toLowerCase()))
      : rawRows
  );

  return (
    <div className="min-h-screen bg-upd-bg">
      {/* Header */}
      <header
        className="shadow-sm border-b-2 border-upd-teal print:hidden"
        style={{ background: 'linear-gradient(135deg, #5B2E91 0%, #7B4FB3 100%)' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="px-6 py-4 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <img src="/upd-logo.svg" alt="UPD" className="w-10 h-10 print:hidden" />
              <h1 className="text-xl font-bold text-white font-heading print:hidden">
                Workshop Survey Dashboard
              </h1>
            </div>
            <div className="print:hidden">
              <WorkshopFilter
                workshops={summary.workshops}
                selected={workshopFilter}
                onChange={setWorkshopFilter}
              />
            </div>
          </div>
          <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-6">
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="w-10 h-10 border-4 border-upd-purple border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-upd-muted">Loading dashboard data...</p>
            </div>
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-center">
            <p className="text-red-700 font-medium">Failed to load data</p>
            <p className="text-red-500 text-sm mt-1">{error}</p>
          </div>
        )}

        {!loading && !error && summary.totalResponses === 0 && (
          <div className="bg-white rounded-xl p-10 shadow-sm border border-gray-100 text-center">
            <div className="text-5xl mb-4">&#x1F4CB;</div>
            <h2 className="text-xl font-bold text-upd-purple mb-2 font-heading">
              No survey data yet
            </h2>
            <p className="text-upd-muted max-w-md mx-auto">
              Submit your first survey to see results here. Data will appear automatically after participants complete the workshop feedback form.
            </p>
            <a
              href={SHEET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 py-3 px-6 rounded-xl text-white font-medium text-sm
                shadow hover:shadow-md transition-all cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #5B2E91 0%, #7B4FB3 100%)' }}
            >
              Open Google Sheet
            </a>
          </div>
        )}

        {!loading && !error && summary.totalResponses > 0 && (
          <>
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Duplicate Warning */}
                <DuplicateWarning duplicateInfo={duplicateInfo} totalResponses={summary.totalResponses} rawRows={rawRows} />

                {/* Score Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <ScoreCard
                    label="Total Responses"
                    value={summary.totalResponses}
                    icon="&#x1F4CB;"
                  />
                  <ScoreCard
                    label="Overall Average"
                    value={summary.overallAverage.toFixed(1)}
                    subtitle="Target: 6.0+"
                    icon="&#x1F3AF;"
                    color={avgColor}
                  />
                  <ScoreCard
                    label="Opt-ins"
                    value={summary.optinCount}
                    subtitle={`${summary.videoInterestCount} video interest`}
                    icon="&#x1F91D;"
                  />
                  <ScoreCard
                    label="First-Time %"
                    value={`${firstTimePct}%`}
                    subtitle={`${ftBreakdown.yes} of ${firstTimeTotal}`}
                    icon="&#x2728;"
                  />
                </div>

                {/* Question Scores */}
                <QuestionScores questionAverages={summary.questionAverages} />

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div className="lg:col-span-2">
                    <WorkshopTrend workshopTrend={summary.workshopTrend} />
                  </div>
                  <div className="space-y-4">
                    <GenderBreakdown genderBreakdown={summary.genderBreakdown} />
                    <FirstTimeChart firstTimeBreakdown={ftBreakdown} />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-center pb-6 pt-2 border-t border-gray-100">
                  <a
                    href={SHEET_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-6 rounded-xl font-medium text-sm
                      border-2 border-upd-purple text-upd-purple
                      hover:bg-upd-purple hover:text-white
                      transition-all duration-200 cursor-pointer"
                  >
                    Open Google Sheet
                  </a>
                </div>
              </div>
            )}

            {/* Grant Summary Tab */}
            {activeTab === 'grant-summary' && (
              <GrantSummary
                questionStats={questionStats}
                rawRows={rawRows}
                workshopBreakdown={workshopBreakdown}
                summary={summary}
              />
            )}

            {/* Participant Feedback Tab */}
            {activeTab === 'feedback' && (
              <ParticipantFeedback comments={enrichedComments} />
            )}
          </>
        )}
      </main>
    </div>
  );
}
