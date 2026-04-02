import { useState } from 'react';

export function ParticipantFeedback({ comments }) {
  const [copySuccess, setCopySuccess] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  if (!comments) return null;

  // Group by workshop
  const grouped = {};
  comments.forEach((c) => {
    const key = c.workshop || 'General';
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(c);
  });

  const workshopNames = Object.keys(grouped).sort();
  const hasComments = comments.length > 0;

  const handleCopyAll = async () => {
    const lines = [];
    workshopNames.forEach((workshop) => {
      lines.push(`--- ${workshop} ---`);
      grouped[workshop].forEach((c) => {
        lines.push('');
        lines.push(`"${c.text}"`);
        const meta = [`Workshop: ${c.workshop}`, `Date: ${c.date}`];
        if (c.avgScore !== null) meta.push(`Avg Score: ${c.avgScore}/7`);
        if (c.showGender && c.gender) meta.push(`Gender: ${c.gender}`);
        lines.push(meta.join(' | '));
      });
      lines.push('');
    });

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('[UPD] Failed to copy comments:', err);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = async () => {
    try {
      const url = `${window.location.origin}${window.location.pathname}#/admin?tab=feedback`;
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
      {hasComments && (
        <div className="flex gap-3 justify-end print:hidden">
          <button
            onClick={handleCopyAll}
            className={`py-2 px-5 rounded-xl font-medium text-sm cursor-pointer
              border-2 transition-all duration-200
              ${copySuccess
                ? 'border-green-500 text-green-600 bg-green-50'
                : 'border-upd-purple text-upd-purple hover:bg-upd-purple hover:text-white'
              }`}
          >
            {copySuccess ? 'Copied!' : 'Copy All Comments'}
          </button>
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
      )}

      {/* Printable Content */}
      <div className="feedback-printable">
        {/* Print-only header */}
        <div className="hidden print:block mb-6">
          <div className="border-t-4 border-upd-purple pt-4">
            <div className="flex items-center gap-3 mb-2">
              <img src="/upd-logo.svg" alt="UPD" className="w-16 h-16" />
              <div>
                <h1 className="text-2xl font-bold text-upd-purple font-heading">
                  Participant Feedback
                </h1>
                <p className="text-sm text-upd-muted italic">
                  Changing the Narrative on Addiction & Recovery
                </p>
              </div>
            </div>
          </div>
        </div>

        {!hasComments ? (
          <div className="bg-white rounded-xl p-10 shadow-sm border border-gray-100 text-center print:hidden">
            <div className="text-4xl mb-3">&#x1F4AC;</div>
            <p className="text-upd-muted">
              No written feedback received for this workshop
            </p>
          </div>
        ) : (
          workshopNames.map((workshop) => (
            <div key={workshop} className="space-y-3">
              <h3 className="text-lg font-bold text-upd-purple font-heading border-b border-upd-purple/20 pb-2">
                Participant Feedback &mdash; {workshop}
              </h3>
              <div className="space-y-3">
                {grouped[workshop].map((c, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 border-l-4 border-l-upd-purple
                      print:shadow-none print:border print:border-l-4 print:border-l-upd-purple print:p-4 print:break-inside-avoid"
                  >
                    <blockquote className="text-upd-dark text-base leading-relaxed mb-3 italic">
                      &ldquo;{c.text}&rdquo;
                    </blockquote>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-upd-muted">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-upd-teal/10 text-upd-teal font-medium">
                        {c.workshop}
                      </span>
                      <span>{c.date}</span>
                      {c.avgScore !== null && (
                        <span className="font-semibold text-upd-purple">
                          Avg Score: {c.avgScore}/7
                        </span>
                      )}
                      {c.showGender && c.gender && (
                        <span>{c.gender}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}

        {/* Print-only footer */}
        {hasComments && (
          <div className="hidden print:block mt-8 pt-4 border-t-2 border-upd-purple/20 text-center">
            <p className="text-xs text-upd-muted">
              Unicorns & Polka Dots | 34367 Heatherwood Ave., Avon, OH 44011 | EIN# 41-2903235
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
