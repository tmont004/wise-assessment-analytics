import { ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { useStudents } from '../../hooks/useStudents'
import Badge from '../common/Badge'
import EmptyState from '../common/EmptyState'
import { formatDate } from '../../utils/formatters'

function SortIcon({ field, sortKey, sortAsc }) {
  if (field !== sortKey) return <ArrowUpDown size={12} className="text-gray-300" />
  return sortAsc ? <ArrowUp size={12} className="text-blue-600" /> : <ArrowDown size={12} className="text-blue-600" />
}

const TH = ({ children, field, sortKey, sortAsc, onSort, className = '' }) => (
  <th
    onClick={() => onSort(field)}
    className={`px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide cursor-pointer hover:text-gray-800 select-none whitespace-nowrap ${className}`}
  >
    <span className="inline-flex items-center gap-1">
      {children}
      <SortIcon field={field} sortKey={sortKey} sortAsc={sortAsc} />
    </span>
  </th>
)

export default function StudentTable({ cohortId }) {
  const {
    students, total,
    search, setSearch,
    sortKey, sortAsc, toggleSort,
    page, setPage, totalPages,
  } = useStudents({ cohortId, pageSize: 20 })

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
      {/* Search */}
      <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name…"
            className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <span className="text-xs text-gray-400">{total} student{total !== 1 ? 's' : ''}</span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {students.length === 0 ? (
          <EmptyState title="No students match" message="Try adjusting your search or filters." />
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100">
              <tr>
                <TH field="lastName"     sortKey={sortKey} sortAsc={sortAsc} onSort={toggleSort}>Name</TH>
                <TH field="grade"        sortKey={sortKey} sortAsc={sortAsc} onSort={toggleSort}>Grade</TH>
                <TH field="gender"       sortKey={sortKey} sortAsc={sortAsc} onSort={toggleSort}>Gender</TH>
                <TH field="rawScore"     sortKey={sortKey} sortAsc={sortAsc} onSort={toggleSort}>Raw</TH>
                <TH field="percentScore" sortKey={sortKey} sortAsc={sortAsc} onSort={toggleSort}>Score</TH>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                <TH field="testDate"     sortKey={sortKey} sortAsc={sortAsc} onSort={toggleSort}>Test Date</TH>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Flags</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {students.map(s => (
                <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                    {s.lastName}, {s.firstName}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{s.grade}</td>
                  <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{s.gender}</td>
                  <td className="px-4 py-3 text-gray-700 font-mono">{s.rawScore}/60</td>
                  <td className="px-4 py-3 font-mono font-semibold text-gray-800">{s.percentScore}%</td>
                  <td className="px-4 py-3">
                    <Badge variant={s.passed ? 'pass' : 'fail'}>{s.passed ? 'Pass' : 'Fail'}</Badge>
                  </td>
                  <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{formatDate(s.testDate)}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 flex-wrap">
                      {s.iep && <Badge variant="blue">IEP</Badge>}
                      {s.ell && <Badge variant="gold">ELL</Badge>}
                      {s.frl && <Badge variant="neutral">FRL</Badge>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>Page {page} of {totalPages}</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30">
              <ChevronLeft size={14} />
            </button>
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
