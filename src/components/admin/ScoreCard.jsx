export function ScoreCard({ label, value, subtitle, icon, color }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 border-l-4 border-l-upd-purple
      hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center gap-2 mb-1">
        {icon && <span className="text-lg">{icon}</span>}
        <p className="text-sm text-upd-muted font-medium">{label}</p>
      </div>
      <p
        className={`text-3xl font-bold font-heading ${color ? '' : 'text-upd-purple'}`}
        style={color ? { color } : undefined}
      >
        {value}
      </p>
      {subtitle && (
        <p className="text-xs text-upd-muted mt-1">{subtitle}</p>
      )}
    </div>
  );
}
