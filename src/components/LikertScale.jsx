import { useState } from 'react';

export function LikertScale({ value, onChange, anchors }) {
  const [hoveredValue, setHoveredValue] = useState(null);
  const scale = [1, 2, 3, 4, 5, 6, 7];

  return (
    <div className="w-full">
      <div className="flex justify-between gap-2">
        {scale.map((n) => {
          const isSelected = value === n;
          const isHovered = hoveredValue === n;

          return (
            <button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              onMouseEnter={() => setHoveredValue(n)}
              onMouseLeave={() => setHoveredValue(null)}
              className={`
                flex-1 min-w-[48px] h-12 rounded-xl text-lg font-semibold
                transition-all duration-200 ease-out cursor-pointer
                border-2 focus:outline-none focus:ring-2 focus:ring-upd-teal focus:ring-offset-2
                ${isSelected
                  ? 'bg-upd-purple border-upd-purple text-white scale-110 shadow-lg animate-scale-pop'
                  : isHovered
                    ? 'bg-upd-purple-light/20 border-upd-purple-light text-upd-purple'
                    : 'bg-white border-gray-200 text-upd-dark hover:border-upd-purple-light'
                }
              `}
              aria-label={`${n} out of 7`}
              aria-pressed={isSelected}
            >
              {n}
            </button>
          );
        })}
      </div>
      <div className="flex justify-between mt-2 px-1">
        <span className="text-sm text-upd-muted font-medium">{anchors.low}</span>
        <span className="text-sm text-upd-muted font-medium">{anchors.high}</span>
      </div>
    </div>
  );
}
