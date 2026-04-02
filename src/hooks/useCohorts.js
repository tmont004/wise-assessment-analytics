import { useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { cohortStats } from '../utils/scoring'

/** Returns cohorts enriched with live stats derived from current students */
export function useCohorts() {
  const { cohorts, students, activeCohortIds, studentsForCohort } = useApp()

  const enriched = useMemo(() =>
    cohorts.map(cohort => {
      const cohortStudents = studentsForCohort(cohort.id)
      return { ...cohort, students: cohortStudents, stats: cohortStats(cohortStudents) }
    }),
    [cohorts, students]
  )

  const activeCohorts = useMemo(() =>
    enriched.filter(c => activeCohortIds.includes(c.id)),
    [enriched, activeCohortIds]
  )

  return { cohorts: enriched, activeCohorts }
}
