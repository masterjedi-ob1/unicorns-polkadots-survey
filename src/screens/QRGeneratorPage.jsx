import { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { WORKSHOP_TYPES } from '../data/questions.js';

export default function QRGeneratorPage() {
  const [workshop, setWorkshop] = useState('');
  const [customWorkshop, setCustomWorkshop] = useState('');
  const [date, setDate] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState(null);
  const canvasRef = useRef(null);

  const workshopName = workshop === 'Other' ? customWorkshop : workshop;
  const baseUrl = window.location.origin + window.location.pathname;

  const surveyUrl = workshopName && date
    ? `${baseUrl}?workshop=${encodeURIComponent(workshopName)}&date=${encodeURIComponent(date)}`
    : '';

  useEffect(() => {
    if (!surveyUrl) {
      setQrDataUrl(null);
      return;
    }

    QRCode.toDataURL(surveyUrl, {
      width: 400,
      margin: 2,
      color: { dark: '#5B2E91', light: '#FFFFFF' },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(null));
  }, [surveyUrl]);

  const handleDownload = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.download = `upd-qr-${workshopName.replace(/\s+/g, '-').toLowerCase()}-${date}.png`;
    link.href = qrDataUrl;
    link.click();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-upd-bg">
      <header
        className="px-6 py-4 shadow-sm"
        style={{ background: 'linear-gradient(135deg, #5B2E91 0%, #7B4FB3 100%)' }}
      >
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <img src="/upd-logo.svg" alt="UPD" className="w-10 h-10" />
          <h1 className="text-xl font-bold text-white font-heading">
            QR Code Generator
          </h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8 print:hidden">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-4">
          <div>
            <label className="block text-sm font-medium text-upd-dark mb-1">
              Workshop Type
            </label>
            <select
              value={workshop}
              onChange={(e) => setWorkshop(e.target.value)}
              className="w-full py-3 px-4 rounded-xl border-2 border-gray-200 text-upd-dark
                font-body cursor-pointer
                focus:outline-none focus:border-upd-teal focus:ring-2 focus:ring-upd-teal/30"
            >
              <option value="">Select a workshop...</option>
              {WORKSHOP_TYPES.map((w) => (
                <option key={w} value={w}>{w}</option>
              ))}
            </select>
          </div>

          {workshop === 'Other' && (
            <div>
              <label className="block text-sm font-medium text-upd-dark mb-1">
                Custom Workshop Name
              </label>
              <input
                type="text"
                value={customWorkshop}
                onChange={(e) => setCustomWorkshop(e.target.value)}
                placeholder="Enter workshop name"
                className="w-full py-3 px-4 rounded-xl border-2 border-gray-200 text-upd-dark
                  font-body
                  focus:outline-none focus:border-upd-teal focus:ring-2 focus:ring-upd-teal/30
                  placeholder:text-upd-muted/50"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-upd-dark mb-1">
              Workshop Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full py-3 px-4 rounded-xl border-2 border-gray-200 text-upd-dark
                font-body cursor-pointer
                focus:outline-none focus:border-upd-teal focus:ring-2 focus:ring-upd-teal/30"
            />
          </div>
        </div>

        {qrDataUrl && (
          <div className="mt-6 bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
            <h2 className="text-lg font-bold text-upd-purple font-heading mb-1">
              {workshopName}
            </h2>
            <p className="text-sm text-upd-muted mb-4">{date}</p>

            <img
              ref={canvasRef}
              src={qrDataUrl}
              alt="QR Code"
              className="mx-auto mb-4"
              style={{ width: 300, height: 300 }}
            />

            <p className="text-xs text-upd-muted mb-4 break-all">{surveyUrl}</p>

            <div className="flex justify-center gap-3">
              <button
                onClick={handleDownload}
                className="py-3 px-6 rounded-xl text-white font-medium text-sm
                  shadow hover:shadow-md transition-all cursor-pointer
                  focus:outline-none focus:ring-2 focus:ring-upd-teal focus:ring-offset-2"
                style={{ background: 'linear-gradient(135deg, #5B2E91 0%, #7B4FB3 100%)' }}
              >
                Download PNG
              </button>
              <button
                onClick={handlePrint}
                className="py-3 px-6 rounded-xl text-upd-purple font-medium text-sm
                  border-2 border-upd-purple hover:bg-upd-purple hover:text-white
                  transition-all cursor-pointer
                  focus:outline-none focus:ring-2 focus:ring-upd-teal focus:ring-offset-2"
              >
                Print
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Print-only view */}
      {qrDataUrl && (
        <div className="hidden print:flex flex-col items-center justify-center min-h-screen">
          <img src="/upd-logo.svg" alt="UPD" className="w-20 h-20 mb-4" />
          <h1 style={{ fontFamily: 'Nunito', color: '#5B2E91', fontSize: '24pt', marginBottom: '4pt' }}>
            Share Your Feedback
          </h1>
          <p style={{ color: '#6C757D', fontSize: '14pt', marginBottom: '8pt' }}>
            {workshopName} &mdash; {date}
          </p>
          <img src={qrDataUrl} alt="QR Code" style={{ width: 350, height: 350 }} />
          <p style={{ color: '#6C757D', fontSize: '11pt', marginTop: '12pt' }}>
            Scan with your phone camera to take the survey
          </p>
          <p style={{ color: '#6C757D', fontSize: '9pt', marginTop: '20pt' }}>
            Unicorns &amp; Polka Dots | unicorns-polkadots.org
          </p>
        </div>
      )}
    </div>
  );
}
