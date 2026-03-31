export function LandingScreen({ onStart }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-10 text-center animate-fade-slide-up"
      style={{ background: 'radial-gradient(ellipse at center, #ffffff 0%, #F8F9FA 60%, #EDE5F5 100%)' }}>
      <img
        src="/upd-logo.svg"
        alt="Unicorns & Polka Dots"
        className="w-[120px] h-[120px] mb-6"
      />
      <h1 className="text-3xl font-bold text-upd-purple mb-2 font-heading">
        Workshop Feedback
      </h1>
      <p className="text-upd-muted text-lg mb-2 italic">
        Changing the Narrative on Addiction &amp; Recovery
      </p>
      <p className="text-upd-dark text-base mb-8 max-w-sm">
        Your feedback helps us create better experiences for everyone.
        This survey is completely anonymous and takes less than 2 minutes.
      </p>
      <button
        onClick={onStart}
        className="w-full max-w-xs py-4 px-8 rounded-xl text-white text-lg font-semibold
          shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer
          focus:outline-none focus:ring-2 focus:ring-upd-teal focus:ring-offset-2"
        style={{ background: 'linear-gradient(135deg, #5B2E91 0%, #7B4FB3 100%)' }}
      >
        Start Survey
      </button>
    </div>
  );
}
