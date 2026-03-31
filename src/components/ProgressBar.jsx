export function ProgressBar({ current, total }) {
  const percentage = Math.round((current / total) * 100);

  return (
    <div className="w-full">
      <div className="flex justify-between mb-1">
        <span className="text-sm text-upd-muted font-medium">
          Question {current} of {total}
        </span>
        <span className="text-sm text-upd-muted font-medium">{percentage}%</span>
      </div>
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${percentage}%`,
            background: 'linear-gradient(135deg, #5AB9D4 0%, #4A9BB8 100%)',
          }}
        />
      </div>
    </div>
  );
}
