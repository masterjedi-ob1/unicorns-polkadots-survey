import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer, Cell,
} from 'recharts';
import { toBoardLabel } from '../../data/question-labels.js';

export function QuestionScores({ questionAverages }) {
  const data = Object.entries(questionAverages).map(([label, avg]) => {
    const boardLabel = toBoardLabel(label);
    return {
      name: boardLabel.length > 25 ? boardLabel.substring(0, 25) + '...' : boardLabel,
      fullLabel: boardLabel,
      avg,
    };
  });

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <h3 className="text-lg font-bold text-upd-dark font-heading mb-4">
        Average Scores by Outcome Area
      </h3>
      <ResponsiveContainer width="100%" height={360}>
        <BarChart data={data} layout="vertical" margin={{ left: 140, right: 20, top: 5, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" domain={[0, 7]} ticks={[1, 2, 3, 4, 5, 6, 7]} />
          <YAxis
            type="category"
            dataKey="name"
            width={130}
            tick={{ fontSize: 11, fill: '#6C757D' }}
          />
          <Tooltip
            formatter={(value) => [value.toFixed(1), 'Average']}
            labelFormatter={(label, payload) => payload?.[0]?.payload?.fullLabel || label}
          />
          <ReferenceLine x={6} stroke="#5AB9D4" strokeDasharray="5 5" label={{ value: 'Target: 6.0', position: 'top', fill: '#5AB9D4', fontSize: 11 }} />
          <Bar
            dataKey="avg"
            radius={[0, 4, 4, 0]}
            maxBarSize={28}
            label={{ position: 'right', fill: '#6C757D', fontSize: 11, formatter: (v) => v.toFixed(1) }}
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.avg >= 6 ? '#5B2E91' : entry.avg >= 5 ? '#7B4FB3' : '#f59e0b'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
