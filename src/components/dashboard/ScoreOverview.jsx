import { Users, CheckCircle, XCircle, TrendingUp } from 'lucide-react'
import StatCard from '../common/StatCard'
import { cohortStats } from '../../utils/scoring'

export default function ScoreOverview({ students }) {
  const stats = cohortStats(students)

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Students"
        value={stats.total}
        sub="across selected cohorts"
        icon={Users}
        accent="blue"
      />
      <StatCard
        label="Pass Rate"
        value={`${stats.passRate}%`}
        sub={`${stats.passed} of ${stats.total} passed`}
        icon={CheckCircle}
        accent="green"
      />
      <StatCard
        label="Average Score"
        value={`${stats.avgPct}%`}
        sub={`${stats.avgRaw} / 60 raw avg`}
        icon={TrendingUp}
        accent="gold"
      />
      <StatCard
        label="Failed"
        value={stats.failed}
        sub={`${100 - stats.passRate}% of students`}
        icon={XCircle}
        accent="red"
      />
    </div>
  )
}
