import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Upload } from 'lucide-react'
import { useState } from 'react'
import Header from '../components/layout/Header'
import ScoreOverview from '../components/dashboard/ScoreOverview'
import ScoreDistributionChart from '../components/dashboard/ScoreDistributionChart'
import CategoryPerformance from '../components/dashboard/CategoryPerformance'
import StudentTable from '../components/students/StudentTable'
import ImportModal from '../components/students/ImportModal'
import { useCohorts } from '../hooks/useCohorts'
import { formatDate } from '../utils/formatters'

export default function CohortDetailPage() {
  const { id } = useParams()
  const { cohorts } = useCohorts()
  const cohort = cohorts.find(c => c.id === id)
  const [showImport, setShowImport] = useState(false)

  if (!cohort) {
    return (
      <div className="p-6">
        <Link to="/cohorts" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 mb-4">
          <ArrowLeft size={14} /> Back to Cohorts
        </Link>
        <p className="text-gray-500">Cohort not found.</p>
      </div>
    )
  }

  return (
    <>
      <Header
        title={cohort.name}
        subtitle={`${cohort.course} · ${cohort.school} · Test: ${formatDate(cohort.testDate)}`}
      />
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <Link to="/cohorts" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800">
            <ArrowLeft size={14} /> All Cohorts
          </Link>
          <button
            onClick={() => setShowImport(true)}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-wise-blue text-white hover:bg-blue-900"
          >
            <Upload size={15} /> Import Students
          </button>
        </div>

        <ScoreOverview students={cohort.students} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ScoreDistributionChart students={cohort.students} />
          <CategoryPerformance students={cohort.students} />
        </div>

        <StudentTable cohortId={cohort.id} />
      </div>

      <ImportModal open={showImport} onClose={() => setShowImport(false)} cohortId={cohort.id} />
    </>
  )
}
