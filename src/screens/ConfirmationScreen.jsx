export function ConfirmationScreen({ contactSubmitted, onDone }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-10 text-center animate-fade-slide-up">
      <div className="text-6xl mb-6">&#x2728;</div>
      <h1 className="text-3xl font-bold text-upd-purple mb-4 font-heading">
        {contactSubmitted ? "You're all set!" : 'Take care!'}
      </h1>
      <p className="text-upd-dark text-lg mb-8 max-w-sm">
        {contactSubmitted
          ? "We'll be in touch. Thank you for being part of the Unicorns & Polka Dots community."
          : 'Thank you for your time today. We hope to see you at a future workshop.'}
      </p>
      <button
        onClick={onDone}
        className="py-3 px-8 rounded-xl text-upd-muted font-medium
          hover:text-upd-dark transition-colors cursor-pointer"
      >
        Done
      </button>
    </div>
  );
}
