export function ThankYouScreen({ onOptIn, onFinish }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-10 text-center animate-fade-slide-up">
      <div className="text-6xl mb-6 sparkle-container">&#x1F49C;</div>
      <h1 className="text-3xl font-bold text-upd-purple mb-4 font-heading">
        Thank you!
      </h1>
      <p className="text-upd-dark text-lg mb-2 max-w-sm">
        Your feedback makes our workshops better for everyone in recovery.
      </p>
      <p className="text-upd-muted text-base mb-8 max-w-sm">
        Your responses are completely anonymous and have been recorded.
      </p>

      <div className="w-full max-w-xs space-y-3">
        <button
          onClick={onOptIn}
          className="w-full py-4 px-8 rounded-xl text-white text-lg font-semibold
            shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer
            focus:outline-none focus:ring-2 focus:ring-upd-teal focus:ring-offset-2"
          style={{ background: 'linear-gradient(135deg, #5AB9D4 0%, #4A9BB8 100%)' }}
        >
          Stay Connected
        </button>
        <button
          onClick={onFinish}
          className="w-full py-3 px-8 rounded-xl text-upd-muted font-medium
            hover:text-upd-dark transition-colors cursor-pointer"
        >
          I'm all set
        </button>
      </div>
    </div>
  );
}
