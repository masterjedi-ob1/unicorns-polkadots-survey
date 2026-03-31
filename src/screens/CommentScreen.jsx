import { useState } from 'react';

export function CommentScreen({ value, onSubmit, onBack }) {
  const [comment, setComment] = useState(value || '');

  return (
    <div className="flex flex-col min-h-screen px-6 py-10">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full animate-fade-slide-up">
        <h2 className="text-2xl font-bold text-upd-purple mb-2 font-heading text-center">
          Any suggestions?
        </h2>
        <p className="text-upd-muted mb-6 text-center">
          Is there anything we could improve or make better/stronger with this activity?
        </p>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Your thoughts are valued (optional)"
          rows={4}
          className="w-full p-4 rounded-xl border-2 border-gray-200 text-upd-dark
            text-base resize-none font-body
            focus:outline-none focus:border-upd-teal focus:ring-2 focus:ring-upd-teal/30
            placeholder:text-upd-muted/50"
        />
        <button
          onClick={() => onSubmit(comment)}
          className="w-full mt-6 py-4 px-8 rounded-xl text-white text-lg font-semibold
            shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer
            focus:outline-none focus:ring-2 focus:ring-upd-teal focus:ring-offset-2"
          style={{ background: 'linear-gradient(135deg, #5B2E91 0%, #7B4FB3 100%)' }}
        >
          Submit Survey
        </button>
      </div>

      <button
        onClick={onBack}
        className="py-3 px-6 rounded-xl text-upd-muted font-medium
          hover:text-upd-dark transition-colors cursor-pointer self-start mt-4"
      >
        Back
      </button>
    </div>
  );
}
