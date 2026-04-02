import { Link } from 'react-router-dom'
import { CheckCircle, XCircle, Users, Calendar, ChevronRight } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { formatDate, formatPct } from '../../utils/formatters'

export default function CohortCard({ cohort }) {
  const { activeCohortIds, toggleCohort } = useApp()
  const active = activeCohortIds.includes(cohort.id)
  const { stats } = cohort

  return (
    <div
      className="bg-white rounded-2xl border-2 shadow-sm transition-all"
      style={{ borderColor: active ? cohort.color : '#e5e7eb' }}
    >
      {/* Header */}
      <div className="px-5 py-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full flex-shrink-0 mt-0.5" style={{ backgroundColor: cohort.color }} />
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">{cohort.name}</h3>
            <p className="text-xs text-gray-500">{cohort.course}</p>
          </div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer mt-1">
          <input
            type="checkbox"
            checked={active}
            onChange={() => toggleCohort(cohort.id)}
            className="sr-only peer"
          />
          <div className="w-9 h-5 bg-gray-200 rounded-full peer peer-checked:bg-wise-blue peer-focus:outline-none
            after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full
            after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
        </label>
      </div>

      {/* Stats */}
      <div className="px-5 pb-4 grid grid-cols-3 gap-3">
        <div className="text-center">
          <p className="text-lg font-bold text-gray-900">{stats.total}</p>
          <p className="text-xs text-gray-400 flex items-center justify-center gap-1"><Users size={10} /> Students</p>
        </div>
        <div className="text-center">
          <p className={`text-lg font-bold ${stats.passRate >= 70 ? 'text-green-600' : 'text-red-500'}`}>
            {stats.passRate}%
          </p>
          <p className="text-xs text-gray-400 flex items-center justify-center gap-1"><CheckCircle size={10} /> Pass Rate</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-gray-900">{stats.avgPct}%</p>
          <p className="text-xs text-gray-400">Avg Score</p>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-gray-400 flex items-center gap-1">
          <Calendar size={11} /> {formatDate(cohort.testDate)}
        </span>
        <Link
          to={`/cohorts/${cohort.id}`}
          className="text-xs font-medium text-blue-600 hover:text-blue-800 flex items-center gap-0.5"
        >
          View <ChevronRight size={12} />
        </Link>
      </div>
    </div>
  )
}
