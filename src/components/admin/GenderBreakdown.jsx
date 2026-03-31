import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS = ['#5B2E91', '#5AB9D4', '#6C757D', '#7B4FB3', '#88D4E8'];

export function GenderBreakdown({ genderBreakdown }) {
  const data = Object.entries(genderBreakdown).map(([name, value]) => ({
    name,
    value,
  }));

  const total = data.reduce((sum, d) => sum + d.value, 0);

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-upd-dark font-heading mb-4">Gender</h3>
        <p className="text-upd-muted text-sm">No data yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <h3 className="text-lg font-bold text-upd-dark font-heading mb-4">Gender</h3>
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
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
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
            <p className="text-2xl font-bold text-upd-purple font-heading">{total}</p>
            <p className="text-xs text-upd-muted">Total</p>
          </div>
        </div>
      </div>
    </div>
  );
}
