// W!SE Financial Literacy Assessment constants

export const WISE_TOTAL_QUESTIONS = 60
export const WISE_PASSING_SCORE = 42        // 70% — standard W!SE passing threshold
export const WISE_PASSING_PERCENT = 70

// Official W!SE content categories and approximate question counts
export const WISE_CATEGORIES = [
  { id: 'banking',    label: 'Banking & Financial Services', questions: 9,  color: '#1a3a5c' },
  { id: 'budgeting',  label: 'Budgeting & Money Management', questions: 11, color: '#2980b9' },
  { id: 'consumer',   label: 'Consumer Skills',              questions: 8,  color: '#27ae60' },
  { id: 'credit',     label: 'Credit & Debt',                questions: 11, color: '#f5a623' },
  { id: 'insurance',  label: 'Insurance',                    questions: 7,  color: '#8e44ad' },
  { id: 'investing',  label: 'Investing & Retirement',       questions: 8,  color: '#e74c3c' },
  { id: 'taxes',      label: 'Taxes & Income',               questions: 6,  color: '#16a085' },
]

export const GRADE_LEVELS = ['9th', '10th', '11th', '12th']

export const GENDERS = ['Male', 'Female', 'Non-binary / Other', 'Prefer not to say']

export const ETHNICITIES = [
  'Asian / Pacific Islander',
  'Black / African American',
  'Hispanic / Latino',
  'Native American / Alaskan Native',
  'White / Caucasian',
  'Multiracial',
  'Other / Not specified',
]

export const SPECIAL_POPULATIONS = [
  { id: 'iep',   label: 'IEP / Special Education' },
  { id: 'ell',   label: 'English Language Learner' },
  { id: 'frl',   label: 'Free / Reduced Lunch' },
  { id: 'gifted', label: 'Gifted & Talented' },
]

export const SCORE_BANDS = [
  { label: '0–49',  min: 0,  max: 49,  color: '#e74c3c' },
  { label: '50–59', min: 50, max: 59,  color: '#e67e22' },
  { label: '60–69', min: 60, max: 69,  color: '#f5a623' },
  { label: '70–79', min: 70, max: 79,  color: '#2ecc71' },
  { label: '80–89', min: 80, max: 89,  color: '#27ae60' },
  { label: '90–100',min: 90, max: 100, color: '#1a7a4a' },
]
