import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { categoryAverages } from '../../utils/scoring'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg px-3 py-2 text-xs">
      <p className="font-semibold text-gray-700">{d.label}</p>
      <p className="text-gray-500">{d.pct}% avg correct ({d.avg.toFixed(1)} / {d.questions})</p>
    </div>
  )
}

export default function CategoryPerformance({ students }) {
  const data = categoryAverages(students).map(c => ({
    ...c,
    shortLabel: c.label.split(' ')[0],   // abbreviate for radar axis
  }))

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
      <h3 className="font-semibold text-gray-900 mb-4">Performance by Category</h3>
      <ResponsiveContainer width="100%" height={260}>
        <RadarChart data={data} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
          <PolarGrid stroke="#e5e7eb" />
          <PolarAngleAxis dataKey="shortLabel" tick={{ fontSize: 11, fill: '#6b7280' }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9 }} tickCount={4} />
          <Radar name="% Correct" dataKey="pct" stroke="#1a3a5c" fill="#1a3a5c" fillOpacity={0.25} />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>

      {/* Legend table */}
      <div className="mt-2 space-y-1.5">
        {data.map(c => (
          <div key={c.id} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: c.color }} />
              <span className="text-gray-600 truncate">{c.label}</span>
            </div>
            <span className={`font-semibold ${c.pct >= 70 ? 'text-green-600' : c.pct >= 55 ? 'text-yellow-600' : 'text-red-500'}`}>
              {c.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
