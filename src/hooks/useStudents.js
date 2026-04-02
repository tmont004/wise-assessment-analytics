import { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext'

/** Sorted + paginated student list with search */
export function useStudents({ cohortId = null, pageSize = 25 } = {}) {
  const { filteredStudents, studentsForCohort } = useApp()
  const [search,  setSearch]  = useState('')
  const [sortKey, setSortKey] = useState('lastName')
  const [sortAsc, setSortAsc] = useState(true)
  const [page,    setPage]    = useState(1)

  const base = cohortId ? studentsForCohort(cohortId) : filteredStudents

  const searched = useMemo(() => {
    if (!search.trim()) return base
    const q = search.toLowerCase()
    return base.filter(s =>
      s.firstName.toLowerCase().includes(q) ||
      s.lastName.toLowerCase().includes(q)  ||
      s.id.toLowerCase().includes(q)
    )
  }, [base, search])

  const sorted = useMemo(() => {
    return [...searched].sort((a, b) => {
      const av = a[sortKey] ?? ''
      const bv = b[sortKey] ?? ''
      if (av < bv) return sortAsc ? -1 : 1
      if (av > bv) return sortAsc ?  1 : -1
      return 0
    })
  }, [searched, sortKey, sortAsc])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const paged = sorted.slice((page - 1) * pageSize, page * pageSize)

  function toggleSort(key) {
    if (key === sortKey) {
      setSortAsc(a => !a)
    } else {
      setSortKey(key)
      setSortAsc(true)
    }
    setPage(1)
  }

  return {
    students:   paged,
    allStudents: sorted,
    total:      sorted.length,
    search,     setSearch: v => { setSearch(v); setPage(1) },
    sortKey,    sortAsc,   toggleSort,
    page,       setPage,   totalPages,
  }
}
