import Header from '../components/layout/Header'
import FilterBar from '../components/common/FilterBar'
import ScoreOverview from '../components/dashboard/ScoreOverview'
import ScoreDistributionChart from '../components/dashboard/ScoreDistributionChart'
import CategoryPerformance from '../components/dashboard/CategoryPerformance'
import TrendChart from '../components/dashboard/TrendChart'
import { useApp } from '../context/AppContext'

export default function DashboardPage() {
  const { filteredStudents } = useApp()

  return (
    <>
      <Header
        title="Dashboard"
        subtitle="W!SE Financial Literacy Assessment — Overview"
      />
      <div className="p-6 space-y-6">
        <FilterBar />
        <ScoreOverview students={filteredStudents} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ScoreDistributionChart students={filteredStudents} />
          <CategoryPerformance students={filteredStudents} />
        </div>
        <TrendChart />
      </div>
    </>
  )
}
