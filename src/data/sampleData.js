import { WISE_CATEGORIES, ETHNICITIES, GENDERS, GRADE_LEVELS } from './constants'

// Deterministic pseudo-random seeded generator
function seededRand(seed) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    return (s >>> 0) / 4294967296
  }
}

function generateStudents(cohortId, count, seed) {
  const rand = seededRand(seed)
  const firstNames = ['Alex','Jordan','Taylor','Casey','Morgan','Riley','Avery','Quinn','Sage','Reese',
    'Blake','Drew','Hayden','Skylar','Dakota','Parker','Emery','Finley','Rowan','Cameron']
  const lastNames  = ['Williams','Johnson','Brown','Davis','Miller','Wilson','Moore','Taylor','Anderson',
    'Thomas','Jackson','White','Harris','Martin','Thompson','Garcia','Martinez','Robinson','Clark','Lewis']

  return Array.from({ length: count }, (_, i) => {
    const r = () => rand()
    const rawScore = Math.round(30 + r() * 35)          // 30–65 raw correct out of 60
    const pct      = Math.round((rawScore / 60) * 100)

    const categoryScores = Object.fromEntries(
      WISE_CATEGORIES.map(c => [c.id, Math.round(r() * c.questions)])
    )

    return {
      id:         `${cohortId}-${String(i + 1).padStart(3, '0')}`,
      cohortId,
      firstName:  firstNames[Math.floor(r() * firstNames.length)],
      lastName:   lastNames[Math.floor(r() * lastNames.length)],
      grade:      GRADE_LEVELS[Math.floor(r() * GRADE_LEVELS.length)],
      gender:     GENDERS[Math.floor(r() * GENDERS.length)],
      ethnicity:  ETHNICITIES[Math.floor(r() * ETHNICITIES.length)],
      iep:        r() < 0.12,
      ell:        r() < 0.10,
      frl:        r() < 0.35,
      rawScore,
      percentScore: pct,
      passed:     rawScore >= 42,
      categoryScores,
      testDate:   null,   // set per cohort below
    }
  })
}

export const SAMPLE_COHORTS = [
  {
    id:          'c2023-p1',
    name:        'Period 1 — 2022–23',
    school:      'Lincoln High School',
    teacher:     'Taylor Montgomery',
    year:        '2022-23',
    period:      1,
    course:      'Personal Finance',
    testDate:    '2023-05-15',
    color:       '#1a3a5c',
  },
  {
    id:          'c2023-p3',
    name:        'Period 3 — 2022–23',
    school:      'Lincoln High School',
    teacher:     'Taylor Montgomery',
    year:        '2022-23',
    period:      3,
    course:      'Personal Finance',
    testDate:    '2023-05-15',
    color:       '#2980b9',
  },
  {
    id:          'c2024-p1',
    name:        'Period 1 — 2023–24',
    school:      'Lincoln High School',
    teacher:     'Taylor Montgomery',
    year:        '2023-24',
    period:      1,
    course:      'Economics / Personal Finance',
    testDate:    '2024-05-14',
    color:       '#27ae60',
  },
  {
    id:          'c2024-p2',
    name:        'Period 2 — 2023–24',
    school:      'Lincoln High School',
    teacher:     'Taylor Montgomery',
    year:        '2023-24',
    period:      2,
    course:      'Economics / Personal Finance',
    testDate:    '2024-05-14',
    color:       '#f5a623',
  },
  {
    id:          'c2025-p1',
    name:        'Period 1 — 2024–25',
    school:      'Lincoln High School',
    teacher:     'Taylor Montgomery',
    year:        '2024-25',
    period:      1,
    course:      'Economics / Personal Finance',
    testDate:    '2025-05-13',
    color:       '#8e44ad',
  },
]

export const SAMPLE_STUDENTS = [
  ...generateStudents('c2023-p1', 24, 1001),
  ...generateStudents('c2023-p3', 22, 2002),
  ...generateStudents('c2024-p1', 26, 3003),
  ...generateStudents('c2024-p2', 25, 4004),
  ...generateStudents('c2025-p1', 28, 5005),
].map(s => ({
  ...s,
  testDate: SAMPLE_COHORTS.find(c => c.id === s.cohortId)?.testDate ?? null,
}))
