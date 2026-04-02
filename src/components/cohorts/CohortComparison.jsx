import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function CohortComparison({ cohorts }) {
  if (cohorts.length < 2) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
        <h3 className="font-semibold text-gray-900 mb-2">Cohort Comparison</h3>
        <p className="text-sm text-gray-400">Enable at least 2 cohorts to compare.</p>
      </div>
    )
  }

  const data = cohorts.map(c => ({
    name: c.name.replace(' — ', '\n'),
    'Pass Rate': c.stats.passRate,
    'Avg Score': c.stats.avgPct,
    fill: c.color,
  }))

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
      <h3 className="font-semibold text-gray-900 mb-4">Cohort Comparison</h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} unit="%" />
          <Tooltip formatter={(v, n) => [`${v}%`, n]} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="Pass Rate" fill="#1a3a5c" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Avg Score" fill="#f5a623" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      {/* Table summary */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-2 font-medium text-gray-500">Cohort</th>
              <th className="text-right py-2 font-medium text-gray-500">n</th>
              <th className="text-right py-2 font-medium text-gray-500">Pass Rate</th>
              <th className="text-right py-2 font-medium text-gray-500">Avg</th>
              <th className="text-right py-2 font-medium text-gray-500">High</th>
              <th className="text-right py-2 font-medium text-gray-500">Low</th>
            </tr>
          </thead>
          <tbody>
            {cohorts.map(c => (
              <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50">
                <td className="py-2 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }} />
                  {c.name}
                </td>
                <td className="text-right py-2 text-gray-600">{c.stats.total}</td>
                <td className={`text-right py-2 font-semibold ${c.stats.passRate >= 70 ? 'text-green-600' : 'text-red-500'}`}>
                  {c.stats.passRate}%
                </td>
                <td className="text-right py-2 text-gray-600">{c.stats.avgPct}%</td>
                <td className="text-right py-2 text-gray-600">{c.stats.high}</td>
                <td className="text-right py-2 text-gray-600">{c.stats.low}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
