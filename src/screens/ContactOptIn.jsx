import { useState } from 'react';

export function ContactOptIn({ onSubmit, onSkip }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    mailingList: false,
    videoTestimonial: false,
  });

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const hasContact = form.name.trim() && (form.email.trim() || form.phone.trim());
  const hasOptIn = form.mailingList || form.videoTestimonial;
  const canSubmit = hasContact && hasOptIn;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (canSubmit) {
      onSubmit(form);
    }
  };

  return (
    <div className="flex flex-col min-h-screen px-6 py-10">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full animate-fade-slide-up">
        <h2 className="text-2xl font-bold text-upd-purple mb-2 font-heading text-center">
          Stay in the Loop!
        </h2>
        <p className="text-upd-muted mb-6 text-center text-sm">
          Want to hear about future workshops and events? Add your info below
          and we'll keep you on our mailing list. This is completely separate
          from your anonymous survey; your name will never be connected to
          your responses.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className="w-full p-4 rounded-xl border-2 border-gray-200 text-upd-dark
              text-base font-body
              focus:outline-none focus:border-upd-teal focus:ring-2 focus:ring-upd-teal/30
              placeholder:text-upd-muted/50"
          />
          <input
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className="w-full p-4 rounded-xl border-2 border-gray-200 text-upd-dark
              text-base font-body
              focus:outline-none focus:border-upd-teal focus:ring-2 focus:ring-upd-teal/30
              placeholder:text-upd-muted/50"
          />
          <input
            type="tel"
            placeholder="Phone number (optional)"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            className="w-full p-4 rounded-xl border-2 border-gray-200 text-upd-dark
              text-base font-body
              focus:outline-none focus:border-upd-teal focus:ring-2 focus:ring-upd-teal/30
              placeholder:text-upd-muted/50"
          />

          <div className="space-y-3 pt-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.mailingList}
                onChange={(e) => update('mailingList', e.target.checked)}
                className="w-5 h-5 rounded accent-upd-purple cursor-pointer"
              />
              <span className="text-upd-dark">Add me to the mailing list</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.videoTestimonial}
                onChange={(e) => update('videoTestimonial', e.target.checked)}
                className="w-5 h-5 rounded accent-upd-purple cursor-pointer"
              />
              <span className="text-upd-dark">
                I'm interested in sharing a video testimonial
              </span>
            </label>
            <p className="text-xs text-upd-muted mt-2 leading-relaxed">
              By providing your info, you're joining our workshop mailing list
              so we can invite you to future events.
            </p>
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            className={`
              w-full mt-4 py-4 px-8 rounded-xl text-white text-lg font-semibold
              shadow-lg transition-all duration-200 cursor-pointer
              focus:outline-none focus:ring-2 focus:ring-upd-teal focus:ring-offset-2
              ${canSubmit
                ? 'hover:shadow-xl opacity-100'
                : 'opacity-50 cursor-not-allowed'
              }
            `}
            style={{ background: 'linear-gradient(135deg, #5AB9D4 0%, #4A9BB8 100%)' }}
          >
            Submit
          </button>
        </form>

        <button
          onClick={onSkip}
          className="mt-4 py-3 text-upd-muted font-medium
            hover:text-upd-dark transition-colors cursor-pointer"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
