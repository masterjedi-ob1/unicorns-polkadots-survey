import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';

export function WorkshopTrend({ workshopTrend }) {
  const data = workshopTrend.map((w) => ({
    name: `${w.workshopName}\n${w.workshopDate}`,
    label: w.workshopName,
    date: w.workshopDate,
    avgScore: w.avgScore,
    responses: w.responseCount,
    firstTime: w.firstTimeCount,
  }));

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-upd-dark font-heading mb-4">Workshop Trend</h3>
        <p className="text-upd-muted text-sm">No workshop data yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <h3 className="text-lg font-bold text-upd-dark font-heading mb-4">Workshop Trend</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data} margin={{ left: 0, right: 20, top: 5, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#6C757D' }}
          />
          <YAxis domain={[0, 7]} ticks={[1, 2, 3, 4, 5, 6, 7]} />
          <Tooltip
            formatter={(value, name) => {
              if (name === 'avgScore') return [value.toFixed(1), 'Avg Score'];
              return [value, name];
            }}
            labelFormatter={(_, payload) => payload?.[0]?.payload?.label || ''}
          />
          <ReferenceLine y={6} stroke="#5AB9D4" strokeDasharray="5 5" label={{ value: 'Target', position: 'right', fill: '#5AB9D4', fontSize: 11 }} />
          <Line
            type="monotone"
            dataKey="avgScore"
            stroke="#5AB9D4"
            strokeWidth={3}
            dot={{ r: 6, fill: '#5B2E91', stroke: '#fff', strokeWidth: 2 }}
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
