import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

export function FirstTimeChart({ firstTimeBreakdown }) {
  const total = firstTimeBreakdown.yes + firstTimeBreakdown.no;
  const firstTimePct = total > 0 ? Math.round((firstTimeBreakdown.yes / total) * 100) : 0;

  const data = [
    { name: 'First Time', value: firstTimeBreakdown.yes },
    { name: 'Returning', value: firstTimeBreakdown.no },
  ];

  if (total === 0) {
    return (
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-upd-dark font-heading mb-4">Retention</h3>
        <p className="text-upd-muted text-sm">No data yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <h3 className="text-lg font-bold text-upd-dark font-heading mb-2">Retention</h3>
      <div className="relative">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={75}
              paddingAngle={3}
              dataKey="value"
            >
              <Cell fill="#5AB9D4" />
              <Cell fill="#5B2E91" />
            </Pie>
            <Tooltip />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              formatter={(value) => <span className="text-sm text-upd-dark">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ marginBottom: 24 }}>
          <div className="text-center">
            <p className="text-2xl font-bold text-upd-teal font-heading">{firstTimePct}%</p>
            <p className="text-xs text-upd-muted">New</p>
          </div>
        </div>
      </div>
    </div>
  );
}
