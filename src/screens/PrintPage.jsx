import { PrintSurvey } from '../components/PrintSurvey.jsx';

export function PrintPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      <div className="print:hidden flex flex-col items-center justify-center min-h-screen px-6 py-10">
        <h1 className="text-2xl font-bold text-upd-purple mb-4 font-heading">
          Print Survey
        </h1>
        <p className="text-upd-muted mb-6 text-center max-w-sm">
          Print this page for a hard copy survey to use at workshops.
          The tear-off contact section is at the bottom.
        </p>
        <button
          onClick={handlePrint}
          className="py-4 px-8 rounded-xl text-white text-lg font-semibold
            shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer
            focus:outline-none focus:ring-2 focus:ring-upd-teal focus:ring-offset-2"
          style={{ background: 'linear-gradient(135deg, #5B2E91 0%, #7B4FB3 100%)' }}
        >
          Print Hard Copy
        </button>
        <p className="text-sm text-upd-muted mt-4">
          Access this page at: /print
        </p>
      </div>
      <PrintSurvey />
    </div>
  );
}
