import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

const PALETTE = ['#1a3a5c','#2980b9','#27ae60','#f5a623','#8e44ad','#e74c3c','#16a085','#e67e22']

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow px-3 py-2 text-xs">
      <p className="font-semibold">{d.label}</p>
      <p>Count: {d.count}</p>
      <p>Pass Rate: {d.passRate}%</p>
      <p>Avg Score: {d.avgScore}%</p>
    </div>
  )
}

export function PieBreakdown({ title, data }) {
  const sorted = [...data].sort((a, b) => b.count - a.count)

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
      <h3 className="font-semibold text-gray-900 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={sorted} dataKey="count" nameKey="label" cx="50%" cy="50%" outerRadius={75} label={({ label, percent }) => `${label} (${(percent * 100).toFixed(0)}%)`} labelLine={false}>
            {sorted.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export function PassRateBreakdown({ title, data }) {
  const sorted = [...data].sort((a, b) => b.passRate - a.passRate)

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
      <h3 className="font-semibold text-gray-900 mb-4">{title} — Pass Rate</h3>
      <ResponsiveContainer width="100%" height={Math.max(160, sorted.length * 36)}>
        <BarChart data={sorted} layout="vertical" margin={{ top: 0, right: 12, left: 4, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
          <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10 }} unit="%" />
          <YAxis type="category" dataKey="label" width={130} tick={{ fontSize: 11 }} />
          <Tooltip formatter={v => [`${v}%`, 'Pass Rate']} />
          <Bar dataKey="passRate" radius={[0, 4, 4, 0]}>
            {sorted.map((entry, i) => (
              <rect key={i} fill={entry.passRate >= 70 ? '#27ae60' : entry.passRate >= 50 ? '#f5a623' : '#e74c3c'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function SpecialPopTable({ data }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
      <h3 className="font-semibold text-gray-900 mb-4">Special Populations</h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="text-left py-2 text-xs font-semibold text-gray-500 uppercase">Group</th>
            <th className="text-right py-2 text-xs font-semibold text-gray-500 uppercase">n</th>
            <th className="text-right py-2 text-xs font-semibold text-gray-500 uppercase">Pass Rate</th>
            <th className="text-right py-2 text-xs font-semibold text-gray-500 uppercase">Avg Score</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {data.map(row => (
            <tr key={row.id} className="hover:bg-gray-50">
              <td className="py-2.5 text-gray-800 font-medium">{row.label}</td>
              <td className="text-right py-2.5 text-gray-600">{row.count}</td>
              <td className={`text-right py-2.5 font-semibold ${row.passRate >= 70 ? 'text-green-600' : 'text-red-500'}`}>
                {row.passRate}%
              </td>
              <td className="text-right py-2.5 text-gray-600">{row.avgScore}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
