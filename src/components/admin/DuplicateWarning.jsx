import { useState } from 'react';

export function DuplicateWarning({ duplicateInfo, totalResponses, rawRows }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const [showDetail, setShowDetail] = useState(false);

  if (!duplicateInfo || !duplicateInfo.found) return null;

  const uniqueEstimate = totalResponses - Math.floor(duplicateInfo.count / 2);

  // Build duplicate pair details from indices
  const duplicateRows = duplicateInfo.indices
    .map((idx) => rawRows?.[idx])
    .filter(Boolean)
    .map((r) => ({
      workshop: String(r.workshopName || 'Unknown'),
      timestamp: String(r.timestamp || ''),
      gender: String(r.gender || ''),
    }));

  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
      <div className="flex items-center gap-3">
        <span className="text-amber-500 text-lg flex-shrink-0">&#x26A0;</span>
        <p className="text-amber-700 text-sm flex-1">
          <strong>{totalResponses} total responses</strong> ({duplicateInfo.count} may
          be duplicates from double-taps &rarr; ~{uniqueEstimate} unique participants
          estimated). Data has not been modified.
        </p>
        <div className="relative flex-shrink-0">
          <button
            type="button"
            onClick={() => setShowTooltip(!showTooltip)}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            className="w-5 h-5 rounded-full bg-amber-200 text-amber-700 text-xs font-bold
              flex items-center justify-center cursor-pointer hover:bg-amber-300 transition-colors"
            aria-label="More info about duplicates"
          >
            ?
          </button>
          {showTooltip && (
            <div className="absolute right-0 top-7 w-64 bg-white border border-gray-200 rounded-lg shadow-lg p-3 z-10">
              <p className="text-xs text-upd-muted leading-relaxed">
                Duplicates are detected when identical Workshop + Date + Gender + Q1-Q9
                scores appear within 60 seconds. This can happen if a participant
                accidentally submits twice.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Expandable detail */}
      {duplicateRows.length > 0 && (
        <div className="mt-2">
          <button
            type="button"
            onClick={() => setShowDetail(!showDetail)}
            className="text-xs text-amber-600 hover:text-amber-800 font-medium cursor-pointer underline"
          >
            {showDetail ? 'Hide duplicate details' : 'Show duplicate details'}
          </button>
          {showDetail && (
            <div className="mt-2 bg-white/60 rounded-lg border border-amber-100 p-3 overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-amber-200">
                    <th className="text-left py-1 px-2 text-amber-700 font-semibold">#</th>
                    <th className="text-left py-1 px-2 text-amber-700 font-semibold">Workshop</th>
                    <th className="text-left py-1 px-2 text-amber-700 font-semibold">Timestamp</th>
                    <th className="text-left py-1 px-2 text-amber-700 font-semibold">Gender</th>
                  </tr>
                </thead>
                <tbody>
                  {duplicateRows.map((r, i) => (
                    <tr key={i} className="border-b border-amber-50">
                      <td className="py-1 px-2 text-amber-600">{i + 1}</td>
                      <td className="py-1 px-2 text-upd-dark">{r.workshop}</td>
                      <td className="py-1 px-2 text-upd-muted">{r.timestamp}</td>
                      <td className="py-1 px-2 text-upd-muted">{r.gender}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}