import Papa from 'papaparse'
import { WISE_TOTAL_QUESTIONS, WISE_PASSING_SCORE, WISE_CATEGORIES } from '../data/constants'

/**
 * Parse a W!SE CSV export into the internal student shape.
 *
 * Expected columns (case-insensitive, trimmed):
 *   first_name, last_name, grade, gender, ethnicity,
 *   raw_score  OR  percent_score,
 *   iep, ell, frl,
 *   [optional] banking, budgeting, consumer, credit, insurance, investing, taxes
 */
export function parseWiseCSV(csvText, cohortId) {
  const { data, errors } = Papa.parse(csvText, {
    header:        true,
    skipEmptyLines: true,
    transformHeader: h => h.trim().toLowerCase().replace(/\s+/g, '_'),
  })

  if (errors.length) {
    throw new Error(`CSV parse errors: ${errors.map(e => e.message).join('; ')}`)
  }

  return data.map((row, idx) => {
    const rawScore     = parseInt(row.raw_score ?? row.score ?? '0', 10) || 0
    const percentScore = row.percent_score
      ? parseFloat(row.percent_score)
      : Math.round((rawScore / WISE_TOTAL_QUESTIONS) * 100)

    const categoryScores = Object.fromEntries(
      WISE_CATEGORIES.map(c => [c.id, parseInt(row[c.id] ?? '0', 10) || 0])
    )

    return {
      id:           `${cohortId}-import-${String(idx + 1).padStart(3, '0')}`,
      cohortId,
      firstName:    (row.first_name ?? row.firstname ?? '').trim(),
      lastName:     (row.last_name  ?? row.lastname  ?? '').trim(),
      grade:        (row.grade ?? '').trim(),
      gender:       (row.gender ?? '').trim(),
      ethnicity:    (row.ethnicity ?? '').trim(),
      iep:          /^(yes|true|1)$/i.test(row.iep ?? ''),
      ell:          /^(yes|true|1)$/i.test(row.ell ?? ''),
      frl:          /^(yes|true|1)$/i.test(row.frl ?? ''),
      rawScore,
      percentScore,
      passed:       rawScore >= WISE_PASSING_SCORE,
      categoryScores,
      testDate:     (row.test_date ?? row.date ?? null) || null,
    }
  })
}

/** Generate a CSV template string for teachers to fill in */
export function csvTemplate() {
  const categoryHeaders = WISE_CATEGORIES.map(c => c.id).join(',')
  const header = `first_name,last_name,grade,gender,ethnicity,raw_score,iep,ell,frl,test_date,${categoryHeaders}`
  const example = `Jane,Doe,11th,Female,White / Caucasian,48,No,No,Yes,2025-05-13,7,9,6,8,5,7,6`
  return `${header}\n${example}\n`
}
