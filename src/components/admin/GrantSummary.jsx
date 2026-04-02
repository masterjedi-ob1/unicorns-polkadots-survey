import { useState } from 'react';
import { toBoardLabel } from '../../data/question-labels.js';

function getRating(avg) {
  if (avg >= 6.0) return { text: 'Excellent', color: 'bg-green-100 text-green-700' };
  if (avg >= 5.0) return { text: 'Good', color: 'bg-amber-100 text-amber-700' };
  if (avg >= 4.0) return { text: 'Fair', color: 'bg-orange-100 text-orange-700' };
  return { text: 'Needs Attention', color: 'bg-red-100 text-red-700' };
}

function KPICard({ label, value, subtitle }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
      <p className="text-sm text-upd-muted font-medium mb-1">{label}</p>
      <p className="text-3xl font-bold text-upd-purple font-heading">{value}</p>
      {subtitle && <p className="text-xs text-upd-muted mt-1">{subtitle}</p>}
    </div>
  );
}

export function GrantSummary({ questionStats, rawRows, workshopBreakdown, summary }) {
  if (!summary || !questionStats) return null;

  const ftBreakdown = summary.firstTimeBreakdown || { yes: 0, no: 0 };
  const ftTotal = ftBreakdown.yes + ftBreakdown.no;
  const firstTimePct = ftTotal > 0 ? Math.round((ftBreakdown.yes / ftTotal) * 100) : 0;
  const returningPct = ftTotal > 0 ? Math.round((ftBreakdown.no / ftTotal) * 100) : 0;

  // Composite scores from question stats
  const q2 = questionStats['Q2: Motivation']?.avg || 0;
  const q3 = questionStats['Q3: Positive Impact']?.avg || 0;
  const q4 = questionStats['Q4: Connected to Others']?.avg || 0;
  const q5 = questionStats['Q5: Reduced Stress/Isolation']?.avg || 0;
  const q6 = questionStats['Q6: Felt Safe & Welcomed']?.avg || 0;
  const q7 = questionStats['Q7: Satisfaction']?.avg || 0;
  const q8 = questionStats['Q8: More Supported']?.avg || 0;
  const q9 = questionStats['Q9: Likely to Recommend']?.avg || 0;

  const recoveryImpact = Math.round(((q2 + q3 + q8) / 3) * 10) / 10;
  const communityConnection = Math.round(((q4 + q5 + q6) / 3) * 10) / 10;

  const [linkCopied, setLinkCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = async () => {
    try {
      const url = `${window.location.origin}${window.location.pathname}#/admin?tab=grant-summary`;
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch (err) {
      console.error('[UPD] Failed to copy link:', err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Action Buttons */}
      <div className="flex gap-3 justify-end print:hidden">
        <button
          onClick={handleCopyLink}
          className={`py-2 px-5 rounded-xl font-medium text-sm cursor-pointer
            border-2 transition-all duration-200
            ${linkCopied
              ? 'border-green-500 text-green-600 bg-green-50'
              : 'border-upd-purple text-upd-purple hover:bg-upd-purple hover:text-white'
            }`}
        >
          {linkCopied ? 'Link Copied!' : 'Copy Link'}
        </button>
        <div className="relative group">
          <button
            onClick={handlePrint}
            className="py-2 px-5 rounded-xl text-white font-medium text-sm cursor-pointer
              shadow hover:shadow-md transition-all"
            style={{ background: 'linear-gradient(135deg, #5B2E91 0%, #7B4FB3 100%)' }}
          >
            Print / Save as PDF
          </button>
          <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-gray-200 rounded-lg shadow-lg p-2 z-10
            opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity text-xs text-upd-muted">
            Use your browser's "Save as PDF" option in the print dialog
          </div>
        </div>
      </div>

      {/* Printable Content */}
      <div className="grant-summary-printable">
        {/* Print-only header */}
        <div className="hidden print:block mb-6">
          <div className="border-t-4 border-upd-purple pt-4">
            <div className="flex items-center gap-3 mb-2">
              <img src="/upd-logo.svg" alt="UPD" className="w-16 h-16" />
              <div>
                <h1 className="text-2xl font-bold text-upd-purple font-heading">
                  Workshop Impact Summary
                </h1>
                <p className="text-sm text-upd-muted italic">
                  Changing the Narrative on Addiction & Recovery
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 print:grid-cols-4">
          <KPICard
            label="Total Participants Surveyed"
            value={summary.totalResponses}
          />
          <KPICard
            label="Overall Satisfaction"
            value={`${q7.toFixed(1)} / 7`}
            subtitle={getRating(q7).text}
          />
          <KPICard
            label="Recovery Impact Score"
            value={`${recoveryImpact.toFixed(1)} / 7`}
            subtitle="Avg of Motivation, Impact, Support"
          />
          <KPICard
            label="Community Connection"
            value={`${communityConnection.toFixed(1)} / 7`}
            subtitle="Avg of Connection, Relief, Safety"
          />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 print:grid-cols-4">
          <KPICard
            label="First-Time Participants"
            value={`${firstTimePct}%`}
            subtitle={`${ftBreakdown.yes} of ${ftTotal} respondents`}
          />
          <KPICard
            label="Returning Participants"
            value={`${returningPct}%`}
            subtitle={`${ftBreakdown.no} of ${ftTotal} respondents`}
          />
          <KPICard
            label="Likelihood to Recommend"
            value={`${q9.toFixed(1)} / 7`}
            subtitle={getRating(q9).text}
          />
          <KPICard
            label="Workshops Covered"
            value={summary.workshops?.length || 0}
          />
        </div>

        {/* Score Summary Table */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 print:shadow-none print:border print:p-4">
          <h3 className="text-lg font-bold text-upd-dark font-heading mb-4">
            Score Summary by Outcome Area
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-upd-purple/20">
                  <th className="text-left py-2 px-3 text-upd-muted font-semibold">Outcome Area</th>
                  <th className="text-center py-2 px-3 text-upd-muted font-semibold">Avg Score</th>
                  <th className="text-center py-2 px-3 text-upd-muted font-semibold">Rating</th>
                  <th className="text-center py-2 px-3 text-upd-muted font-semibold">% Scoring 6+</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(questionStats).map(([rawLabel, stat]) => {
                  const rating = getRating(stat.avg);
                  return (
                    <tr key={rawLabel} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-2 px-3 font-medium text-upd-dark">
                        {toBoardLabel(rawLabel)}
                      </td>
                      <td className="py-2 px-3 text-center font-semibold text-upd-purple">
                        {stat.avg.toFixed(1)} / 7
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${rating.color}`}>
                          {rating.text}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-center font-semibold text-upd-dark">
                        {stat.pctSixPlus}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Workshop Breakdown Table */}
        {workshopBreakdown && workshopBreakdown.length > 0 && (
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 print:shadow-none print:border print:p-4">
            <h3 className="text-lg font-bold text-upd-dark font-heading mb-4">
              Workshop Breakdown
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-upd-purple/20">
                    <th className="text-left py-2 px-3 text-upd-muted font-semibold">Workshop</th>
                    <th className="text-center py-2 px-3 text-upd-muted font-semibold">Date</th>
                    <th className="text-center py-2 px-3 text-upd-muted font-semibold">Responses</th>
                    <th className="text-center py-2 px-3 text-upd-muted font-semibold">Avg Score</th>
                    <th className="text-left py-2 px-3 text-upd-muted font-semibold">Top Strength</th>
                    <th className="text-left py-2 px-3 text-upd-muted font-semibold">Area for Growth</th>
                  </tr>
                </thead>
                <tbody>
                  {workshopBreakdown.map((w, i) => (
                    <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-2 px-3 font-medium text-upd-dark">{w.workshop}</td>
                      <td className="py-2 px-3 text-center text-upd-muted">{w.date}</td>
                      <td className="py-2 px-3 text-center font-semibold text-upd-purple">{w.responses}</td>
                      <td className="py-2 px-3 text-center">
                        <span className={`font-semibold ${w.avgScore >= 6 ? 'text-green-600' : w.avgScore >= 5 ? 'text-amber-600' : 'text-red-600'}`}>
                          {w.avgScore.toFixed(1)} / 7
                        </span>
                      </td>
                      <td className="py-2 px-3 text-upd-dark text-xs">
                        {w.topStrength ? toBoardLabel(w.topStrength) : '-'}
                      </td>
                      <td className="py-2 px-3 text-upd-dark text-xs">
                        {w.areaForGrowth ? toBoardLabel(w.areaForGrowth) : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Print-only footer */}
        <div className="hidden print:block mt-8 pt-4 border-t-2 border-upd-purple/20 text-center">
          <p className="text-xs text-upd-muted">
            Unicorns & Polka Dots | 34367 Heatherwood Ave., Avon, OH 44011 | EIN# 41-2903235
          </p>
          <p className="text-xs text-upd-muted mt-1">
            joebrady.upd@gmail.com | unicorns-polkadots.org
          </p>
        </div>
      </div>
    </div>
  );
}
