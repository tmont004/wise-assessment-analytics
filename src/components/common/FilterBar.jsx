import { Filter, X } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { GRADE_LEVELS, GENDERS, ETHNICITIES } from '../../data/constants'

export default function FilterBar() {
  const { filterGrade, filterGender, filterEthnicity, filterPassed, setFilter, clearFilters } = useApp()

  const hasFilters = filterGrade || filterGender || filterEthnicity || filterPassed !== null

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1 text-xs text-gray-500 font-medium">
        <Filter size={14} /> Filters
      </span>

      {/* Grade */}
      <select
        value={filterGrade ?? ''}
        onChange={e => setFilter('filterGrade', e.target.value || null)}
        className="text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <option value="">All Grades</option>
        {GRADE_LEVELS.map(g => <option key={g} value={g}>{g}</option>)}
      </select>

      {/* Gender */}
      <select
        value={filterGender ?? ''}
        onChange={e => setFilter('filterGender', e.target.value || null)}
        className="text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <option value="">All Genders</option>
        {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
      </select>

      {/* Ethnicity */}
      <select
        value={filterEthnicity ?? ''}
        onChange={e => setFilter('filterEthnicity', e.target.value || null)}
        className="text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <option value="">All Ethnicities</option>
        {ETHNICITIES.map(e => <option key={e} value={e}>{e}</option>)}
      </select>

      {/* Pass/Fail */}
      <select
        value={filterPassed === null ? '' : filterPassed ? 'pass' : 'fail'}
        onChange={e => {
          const v = e.target.value
          setFilter('filterPassed', v === '' ? null : v === 'pass')
        }}
        className="text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <option value="">Pass & Fail</option>
        <option value="pass">Passed Only</option>
        <option value="fail">Failed Only</option>
      </select>

      {hasFilters && (
        <button
          onClick={clearFilters}
          className="inline-flex items-center gap-1 text-xs text-red-500 hover:text-red-700 font-medium px-2 py-1 rounded-lg hover:bg-red-50 transition-colors"
        >
          <X size={12} /> Clear
        </button>
      )}
    </div>
  )
}
