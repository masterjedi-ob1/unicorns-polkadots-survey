import { useState, useEffect } from 'react';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'grant-summary', label: 'Grant Summary' },
  { id: 'feedback', label: 'Participant Feedback' },
];

export function TabNavigation({ activeTab, onTabChange }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (isMobile) {
    return (
      <div className="px-4 py-2 print:hidden">
        <select
          value={activeTab}
          onChange={(e) => onTabChange(e.target.value)}
          className="w-full py-2 px-3 rounded-lg border-2 border-white/30 bg-white/10 text-white
            font-medium text-sm cursor-pointer backdrop-blur-sm
            focus:outline-none focus:border-upd-teal focus:ring-2 focus:ring-upd-teal/30"
        >
          {TABS.map((tab) => (
            <option key={tab.id} value={tab.id} className="text-upd-dark bg-white">
              {tab.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <nav className="flex gap-1 px-6 print:hidden" role="tablist">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={activeTab === tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`
            py-2 px-4 rounded-t-lg text-sm font-semibold cursor-pointer
            transition-all duration-200
            ${activeTab === tab.id
              ? 'bg-white text-upd-purple shadow-sm'
              : 'text-white/80 hover:text-white hover:bg-white/10'
            }
          `}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
