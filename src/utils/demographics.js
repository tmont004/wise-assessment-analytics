import { GENDERS, ETHNICITIES, GRADE_LEVELS, SPECIAL_POPULATIONS } from '../data/constants'

/** Break down students by any categorical field */
function breakdownBy(students, field, categories) {
  return categories.map(cat => {
    const group = students.filter(s => s[field] === cat)
    const passed = group.filter(s => s.passed).length
    return {
      label:    cat,
      count:    group.length,
      passed,
      failed:   group.length - passed,
      passRate: group.length ? Math.round((passed / group.length) * 100) : 0,
      avgScore: group.length
        ? +(group.reduce((sum, s) => sum + s.percentScore, 0) / group.length).toFixed(1)
        : 0,
    }
  }).filter(d => d.count > 0)
}

export function genderBreakdown(students) {
  return breakdownBy(students, 'gender', GENDERS)
}

export function ethnicityBreakdown(students) {
  return breakdownBy(students, 'ethnicity', ETHNICITIES)
}

export function gradeLevelBreakdown(students) {
  return breakdownBy(students, 'grade', GRADE_LEVELS)
}

export function specialPopulationsBreakdown(students) {
  return SPECIAL_POPULATIONS.map(pop => {
    const group  = students.filter(s => s[pop.id])
    const passed = group.filter(s => s.passed).length
    return {
      id:       pop.id,
      label:    pop.label,
      count:    group.length,
      passed,
      failed:   group.length - passed,
      passRate: group.length ? Math.round((passed / group.length) * 100) : 0,
      avgScore: group.length
        ? +(group.reduce((sum, s) => sum + s.percentScore, 0) / group.length).toFixed(1)
        : 0,
    }
  })
}

export function allDemographics(students) {
  return {
    gender:            genderBreakdown(students),
    ethnicity:         ethnicityBreakdown(students),
    gradeLevel:        gradeLevelBreakdown(students),
    specialPopulations: specialPopulationsBreakdown(students),
  }
}
