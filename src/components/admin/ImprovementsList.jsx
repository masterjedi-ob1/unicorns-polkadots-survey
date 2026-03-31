export function ImprovementsList({ improvements }) {
  if (improvements.length === 0) {
    return (
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-upd-dark font-heading mb-4">
          Improvement Suggestions
        </h3>
        <div className="text-center py-4">
          <div className="text-3xl mb-2">&#x1F4AC;</div>
          <p className="text-upd-muted text-sm">
            No suggestions yet. Comments will appear here as participants share feedback.
          </p>
        </div>
      </div>
    );
  }

  // Group by workshop
  const grouped = {};
  improvements.forEach((item) => {
    const key = item.workshop || 'General';
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(item);
  });

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <h3 className="text-lg font-bold text-upd-dark font-heading mb-4">
        Improvement Suggestions
      </h3>
      <div className="max-h-80 overflow-y-auto space-y-4">
        {Object.entries(grouped).map(([workshop, items]) => (
          <div key={workshop}>
            <h4 className="text-sm font-semibold text-upd-purple mb-2">{workshop}</h4>
            <div className="space-y-2">
              {items.map((item, i) => (
                <div
                  key={i}
                  className="bg-upd-bg rounded-lg p-3 border border-gray-100 border-l-4 border-l-upd-purple"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-upd-teal/10 text-upd-teal text-xs font-medium">
                      {workshop}
                    </span>
                    <span className="text-xs text-upd-muted">{item.date}</span>
                  </div>
                  <p className="text-sm text-upd-dark">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
