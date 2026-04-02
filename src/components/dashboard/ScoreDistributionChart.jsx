import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer } from 'recharts'
import { scoreDistribution } from '../../utils/scoring'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg px-3 py-2 text-xs">
      <p className="font-semibold text-gray-700">{label}%</p>
      <p className="text-gray-500">{payload[0].value} student{payload[0].value !== 1 ? 's' : ''}</p>
    </div>
  )
}

export default function ScoreDistributionChart({ students }) {
  const data = scoreDistribution(students)

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Score Distribution</h3>
        <span className="text-xs text-gray-400 bg-green-50 text-green-600 px-2 py-0.5 rounded-full font-medium">
          Passing ≥ 70%
        </span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine x="70–79" stroke="#27ae60" strokeDasharray="4 2" label={{ value: 'Pass', fill: '#27ae60', fontSize: 10 }} />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {data.map((entry, i) => (
              <rect key={i} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
