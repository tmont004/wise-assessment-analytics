import { createContext, useContext, useReducer, useCallback } from 'react'
import { SAMPLE_COHORTS, SAMPLE_STUDENTS } from '../data/sampleData'

const AppContext = createContext(null)

const initialState = {
  cohorts:          SAMPLE_COHORTS,
  students:         SAMPLE_STUDENTS,
  activeCohortIds:  SAMPLE_COHORTS.map(c => c.id),   // all selected by default
  filterGrade:      null,
  filterGender:     null,
  filterEthnicity:  null,
  filterPassed:     null,   // null = all, true = passed, false = failed
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_COHORT':
      return {
        ...state,
        cohorts:         [...state.cohorts, action.cohort],
        activeCohortIds: [...state.activeCohortIds, action.cohort.id],
      }

    case 'UPDATE_COHORT':
      return {
        ...state,
        cohorts: state.cohorts.map(c =>
          c.id === action.cohort.id ? { ...c, ...action.cohort } : c
        ),
      }

    case 'DELETE_COHORT':
      return {
        ...state,
        cohorts:         state.cohorts.filter(c => c.id !== action.cohortId),
        students:        state.students.filter(s => s.cohortId !== action.cohortId),
        activeCohortIds: state.activeCohortIds.filter(id => id !== action.cohortId),
      }

    case 'ADD_STUDENTS':
      return {
        ...state,
        students: [...state.students, ...action.students],
      }

    case 'TOGGLE_COHORT': {
      const active = state.activeCohortIds
      return {
        ...state,
        activeCohortIds: active.includes(action.cohortId)
          ? active.filter(id => id !== action.cohortId)
          : [...active, action.cohortId],
      }
    }

    case 'SET_ACTIVE_COHORTS':
      return { ...state, activeCohortIds: action.ids }

    case 'SET_FILTER':
      return { ...state, [action.key]: action.value }

    case 'CLEAR_FILTERS':
      return { ...state, filterGrade: null, filterGender: null, filterEthnicity: null, filterPassed: null }

    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const addCohort        = useCallback(cohort   => dispatch({ type: 'ADD_COHORT', cohort }), [])
  const updateCohort     = useCallback(cohort   => dispatch({ type: 'UPDATE_COHORT', cohort }), [])
  const deleteCohort     = useCallback(cohortId => dispatch({ type: 'DELETE_COHORT', cohortId }), [])
  const addStudents      = useCallback(students => dispatch({ type: 'ADD_STUDENTS', students }), [])
  const toggleCohort     = useCallback(cohortId => dispatch({ type: 'TOGGLE_COHORT', cohortId }), [])
  const setActiveCohorts = useCallback(ids      => dispatch({ type: 'SET_ACTIVE_COHORTS', ids }), [])
  const setFilter        = useCallback((key, value) => dispatch({ type: 'SET_FILTER', key, value }), [])
  const clearFilters     = useCallback(()       => dispatch({ type: 'CLEAR_FILTERS' }), [])

  // Derived: students belonging to a specific cohort
  const studentsForCohort = useCallback(
    cohortId => state.students.filter(s => s.cohortId === cohortId),
    [state.students]
  )

  // Derived: all students in currently-active cohorts, with active filters applied
  const filteredStudents = (() => {
    let s = state.students.filter(st => state.activeCohortIds.includes(st.cohortId))
    if (state.filterGrade)     s = s.filter(st => st.grade     === state.filterGrade)
    if (state.filterGender)    s = s.filter(st => st.gender    === state.filterGender)
    if (state.filterEthnicity) s = s.filter(st => st.ethnicity === state.filterEthnicity)
    if (state.filterPassed !== null) s = s.filter(st => st.passed === state.filterPassed)
    return s
  })()

  return (
    <AppContext.Provider value={{
      ...state,
      filteredStudents,
      addCohort,
      updateCohort,
      deleteCohort,
      addStudents,
      toggleCohort,
      setActiveCohorts,
      studentsForCohort,
      setFilter,
      clearFilters,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
