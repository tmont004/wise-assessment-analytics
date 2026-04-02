import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, ResponsiveContainer } from 'recharts'
import { useCohorts } from '../../hooks/useCohorts'

export default function TrendChart() {
  const { cohorts } = useCohorts()

  // Build one data point per cohort year, averaging periods
  const byYear = cohorts.reduce((acc, c) => {
    const key = c.year ?? c.name
    if (!acc[key]) acc[key] = { year: key, cohorts: [] }
    acc[key].cohorts.push(c)
    return acc
  }, {})

  const data = Object.values(byYear).map(({ year, cohorts: cs }) => {
    const avgPass = cs.reduce((s, c) => s + c.stats.passRate, 0) / cs.length
    const avgScore = cs.reduce((s, c) => s + c.stats.avgPct, 0) / cs.length
    return {
      year,
      'Pass Rate': +avgPass.toFixed(1),
      'Avg Score': +avgScore.toFixed(1),
    }
  }).sort((a, b) => a.year.localeCompare(b.year))

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
      <h3 className="font-semibold text-gray-900 mb-4">Year-over-Year Trends</h3>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="year" tick={{ fontSize: 11 }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} unit="%" />
          <Tooltip formatter={(v, n) => [`${v}%`, n]} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <ReferenceLine y={70} stroke="#27ae60" strokeDasharray="4 2" />
          <Line type="monotone" dataKey="Pass Rate" stroke="#1a3a5c" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
          <Line type="monotone" dataKey="Avg Score" stroke="#f5a623" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
