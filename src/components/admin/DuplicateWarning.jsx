import { useState } from 'react';

export function DuplicateWarning({ duplicateInfo }) {
  const [showTooltip, setShowTooltip] = useState(false);

  if (!duplicateInfo || !duplicateInfo.found) return null;

  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-center gap-3">
      <span className="text-amber-500 text-lg flex-shrink-0">&#x26A0;</span>
      <p className="text-amber-700 text-sm flex-1">
        <strong>Note:</strong> {duplicateInfo.count} responses may be duplicates
        (identical scores within 60 seconds). Data has not been modified.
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
              This can happen if a participant accidentally submits twice.
              Contact your administrator if you&apos;d like these reviewed.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
