const GENDER_OPTIONS = ['Male', 'Female', 'Prefer not to say'];

export function GenderSelect({ value, onSelect }) {
  return (
    <div className="flex flex-col items-center min-h-screen px-6 py-10 animate-fade-slide-up">
      <h2 className="text-2xl font-bold text-upd-purple mb-2 font-heading text-center">
        Before we begin
      </h2>
      <p className="text-upd-muted mb-8 text-center">
        This helps us understand who we serve.
      </p>
      <div className="w-full max-w-sm space-y-3">
        {GENDER_OPTIONS.map((option) => (
          <button
            key={option}
            onClick={() => onSelect(option)}
            className={`
              w-full py-4 px-6 rounded-xl text-lg font-medium
              transition-all duration-200 cursor-pointer border-2
              focus:outline-none focus:ring-2 focus:ring-upd-teal focus:ring-offset-2
              ${value === option
                ? 'bg-upd-purple border-upd-purple text-white shadow-lg'
                : 'bg-white border-gray-200 text-upd-dark hover:border-upd-purple-light'
              }
            `}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
