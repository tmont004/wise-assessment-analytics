import { useState } from 'react'
import { Plus } from 'lucide-react'
import Header from '../components/layout/Header'
import CohortCard from '../components/cohorts/CohortCard'
import CohortComparison from '../components/cohorts/CohortComparison'
import AddCohortModal from '../components/cohorts/AddCohortModal'
import { useCohorts } from '../hooks/useCohorts'
import { useApp } from '../context/AppContext'

export default function CohortsPage() {
  const { cohorts, activeCohorts } = useCohorts()
  const { setActiveCohorts } = useApp()
  const [showAdd, setShowAdd] = useState(false)

  return (
    <>
      <Header title="Cohorts" subtitle="Manage and compare class cohorts" />
      <div className="p-6 space-y-6">

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveCohorts(cohorts.map(c => c.id))}
              className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
            >
              Select All
            </button>
            <button
              onClick={() => setActiveCohorts([])}
              className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
            >
              Deselect All
            </button>
          </div>
          <button
            onClick={() => setShowAdd(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-wise-blue text-white text-sm font-semibold rounded-xl hover:bg-blue-900 transition-colors"
          >
            <Plus size={16} /> Add Cohort
          </button>
        </div>

        {/* Cohort cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {cohorts.map(c => <CohortCard key={c.id} cohort={c} />)}
        </div>

        {/* Comparison */}
        <CohortComparison cohorts={activeCohorts} />
      </div>

      <AddCohortModal open={showAdd} onClose={() => setShowAdd(false)} />
    </>
  )
}
