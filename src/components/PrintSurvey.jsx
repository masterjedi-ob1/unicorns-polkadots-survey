import { QUESTIONS } from '../data/questions.js';

export function PrintSurvey() {
  return (
    <div className="print-survey hidden print:block">
      <style>{`
        @media print {
          @page {
            size: letter;
            margin: 0.5in;
          }
          body { background: white; }
          .print-survey { display: block !important; }
          #root > *:not(.print-survey) { display: none !important; }
        }
        .print-survey {
          font-family: 'Source Sans 3', 'Source Sans Pro', sans-serif;
          color: #2D2D2D;
          font-size: 11pt;
          line-height: 1.4;
          border-top: 3pt solid #5B2E91;
          padding-top: 8pt;
        }
        .print-survey h1 {
          font-family: 'Nunito', sans-serif;
          color: #5B2E91;
          font-size: 18pt;
          margin: 0 0 2pt 0;
        }
        .print-survey .tagline {
          color: #6C757D;
          font-style: italic;
          font-size: 10pt;
          margin-bottom: 12pt;
        }
        .print-survey .instructions {
          background: #F8F9FA;
          padding: 8pt;
          border-radius: 4pt;
          margin-bottom: 12pt;
          font-size: 10pt;
        }
        .print-survey .question {
          margin-bottom: 10pt;
          page-break-inside: avoid;
        }
        .print-survey .question:nth-child(even) {
          background: #F8F9FA;
          padding: 4pt 6pt;
          border-radius: 2pt;
        }
        .print-survey .question-text {
          font-weight: 600;
          margin-bottom: 4pt;
        }
        .print-survey .scale-row {
          display: flex;
          align-items: center;
          gap: 4pt;
        }
        .print-survey .scale-label {
          font-size: 8pt;
          color: #6C757D;
          width: 70pt;
        }
        .print-survey .scale-label-right {
          text-align: right;
        }
        .print-survey .circle {
          width: 18pt;
          height: 18pt;
          border: 1.5pt solid #5B2E91;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 8pt;
          color: #5B2E91;
        }
        .print-survey .gender-row,
        .print-survey .first-time-row {
          display: flex;
          gap: 16pt;
          align-items: center;
          margin-bottom: 10pt;
        }
        .print-survey .checkbox {
          width: 12pt;
          height: 12pt;
          border: 1.5pt solid #5B2E91;
          display: inline-block;
          margin-right: 4pt;
          vertical-align: middle;
        }
        .print-survey .comment-box {
          border: 1.5pt solid #ccc;
          border-radius: 4pt;
          height: 72pt;
          width: 100%;
          margin-top: 4pt;
        }
        .print-survey .tear-off {
          border-top: 2pt dashed #5B2E91;
          margin-top: 16pt;
          padding-top: 12pt;
          page-break-inside: avoid;
        }
        .print-survey .tear-off h2 {
          font-family: 'Nunito', sans-serif;
          color: #5AB9D4;
          font-size: 13pt;
          margin: 0 0 8pt 0;
        }
        .print-survey .contact-field {
          border-bottom: 1pt solid #ccc;
          height: 20pt;
          margin-bottom: 8pt;
          display: flex;
          align-items: flex-end;
        }
        .print-survey .contact-label {
          font-size: 9pt;
          color: #6C757D;
          margin-right: 8pt;
          white-space: nowrap;
        }
        .print-survey .footer {
          text-align: center;
          font-size: 8pt;
          color: #6C757D;
          margin-top: 12pt;
        }
      `}</style>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12pt', marginBottom: '8pt' }}>
        <img src="/upd-logo.svg" alt="Unicorns & Polka Dots" style={{ width: '80pt', height: '80pt' }} />
        <div>
          <h1>Workshop Feedback Survey</h1>
          <p className="tagline">Changing the Narrative on Addiction &amp; Recovery</p>
        </div>
      </div>

      <div className="instructions">
        Circle one number (1-7) for each question. Your responses are anonymous.
      </div>

      <div className="gender-row">
        <strong style={{ marginRight: '8pt' }}>Gender:</strong>
        <span><span className="checkbox" /> Male</span>
        <span><span className="checkbox" /> Female</span>
        <span><span className="checkbox" /> Prefer not to say</span>
      </div>

      {QUESTIONS.map((q, i) => (
        <div key={q.id} className="question">
          <div className="question-text">{i + 1}. {q.text}</div>
          <div className="scale-row">
            <span className="scale-label scale-label-right">{q.anchors.low}</span>
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <span key={n} className="circle">{n}</span>
            ))}
            <span className="scale-label">{q.anchors.high}</span>
          </div>
        </div>
      ))}

      <div className="first-time-row">
        <strong>First time participating?</strong>
        <span><span className="checkbox" /> Yes</span>
        <span><span className="checkbox" /> No</span>
      </div>

      <div className="question">
        <div className="question-text">
          Is there anything we could improve or make better/stronger?
        </div>
        <div className="comment-box" />
      </div>

      <div className="tear-off">
        <p style={{ fontSize: '9pt', color: '#6C757D', margin: '0 0 4pt 0' }}>
          <strong>&#9986; Tear off and hand to Joe if you'd like to stay connected</strong>
        </p>
        <h2>Stay Connected</h2>
        <p style={{ fontSize: '9pt', color: '#6C757D', marginBottom: '8pt' }}>
          This section is completely separate from your survey above.
        </p>
        <div className="contact-field">
          <span className="contact-label">Name:</span>
        </div>
        <div className="contact-field">
          <span className="contact-label">Email:</span>
        </div>
        <div className="contact-field">
          <span className="contact-label">Phone:</span>
        </div>
        <div style={{ display: 'flex', gap: '16pt', marginTop: '8pt' }}>
          <span><span className="checkbox" /> Add me to the mailing list</span>
          <span><span className="checkbox" /> Interested in video testimonial</span>
        </div>
      </div>

      <div className="footer">
        Unicorns &amp; Polka Dots | unicorns-polkadots.org | EIN# 41-2903235
        <br />Or scan a QR code to take this survey digitally
      </div>
    </div>
  );
}
