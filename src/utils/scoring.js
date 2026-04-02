import { WISE_PASSING_SCORE, WISE_TOTAL_QUESTIONS, SCORE_BANDS, WISE_CATEGORIES } from '../data/constants'

/** Pass rate as a percentage (0–100) for an array of students */
export function passRate(students) {
  if (!students.length) return 0
  return Math.round((students.filter(s => s.passed).length / students.length) * 100)
}

/** Average raw score for an array of students */
export function avgRawScore(students) {
  if (!students.length) return 0
  return +(students.reduce((sum, s) => sum + s.rawScore, 0) / students.length).toFixed(1)
}

/** Average percent score */
export function avgPercentScore(students) {
  if (!students.length) return 0
  return +(students.reduce((sum, s) => sum + s.percentScore, 0) / students.length).toFixed(1)
}

/** Highest score */
export function highScore(students) {
  if (!students.length) return 0
  return Math.max(...students.map(s => s.rawScore))
}

/** Lowest score */
export function lowScore(students) {
  if (!students.length) return 0
  return Math.min(...students.map(s => s.rawScore))
}

/** Median raw score */
export function medianScore(students) {
  if (!students.length) return 0
  const sorted = [...students].map(s => s.rawScore).sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

/** Score distribution bucketed into SCORE_BANDS */
export function scoreDistribution(students) {
  return SCORE_BANDS.map(band => ({
    ...band,
    count: students.filter(s => s.percentScore >= band.min && s.percentScore <= band.max).length,
  }))
}

/** Per-category average percent correct */
export function categoryAverages(students) {
  if (!students.length) return WISE_CATEGORIES.map(c => ({ ...c, avg: 0, pct: 0 }))
  return WISE_CATEGORIES.map(c => {
    const avg = students.reduce((sum, s) => sum + (s.categoryScores?.[c.id] ?? 0), 0) / students.length
    return { ...c, avg: +avg.toFixed(2), pct: +((avg / c.questions) * 100).toFixed(1) }
  })
}

/** Summary stats object for a student array */
export function cohortStats(students) {
  return {
    total:      students.length,
    passed:     students.filter(s => s.passed).length,
    failed:     students.filter(s => !s.passed).length,
    passRate:   passRate(students),
    avgRaw:     avgRawScore(students),
    avgPct:     avgPercentScore(students),
    high:       highScore(students),
    low:        lowScore(students),
    median:     medianScore(students),
    categories: categoryAverages(students),
  }
}

/** Compare stats across multiple cohorts */
export function compareCohortsStats(cohortsWithStudents) {
  return cohortsWithStudents.map(({ cohort, students }) => ({
    cohort,
    stats: cohortStats(students),
  }))
}
