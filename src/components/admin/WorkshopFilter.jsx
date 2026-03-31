export function WorkshopFilter({ workshops, selected, onChange }) {
  return (
    <select
      value={selected}
      onChange={(e) => onChange(e.target.value)}
      className="py-2 px-4 rounded-xl border-2 border-gray-200 bg-white text-upd-dark
        font-medium text-sm cursor-pointer
        focus:outline-none focus:border-upd-teal focus:ring-2 focus:ring-upd-teal/30"
    >
      <option value="">All Workshops</option>
      {workshops.map((w) => (
        <option key={w} value={w}>{w}</option>
      ))}
    </select>
  );
}
