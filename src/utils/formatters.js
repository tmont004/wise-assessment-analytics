/** Format a raw score as "42 / 60" */
export function formatRawScore(raw, total = 60) {
  return `${raw} / ${total}`
}

/** Format a percentage with a % sign */
export function formatPct(value) {
  if (value == null) return '—'
  return `${value}%`
}

/** Format a date string to a readable locale date */
export function formatDate(dateStr) {
  if (!dateStr) return '—'
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

/** Truncate a string to maxLen characters with ellipsis */
export function truncate(str, maxLen = 30) {
  if (!str) return ''
  return str.length > maxLen ? str.slice(0, maxLen - 1) + '…' : str
}

/** Build a full name from first / last */
export function fullName(student) {
  return `${student.firstName} ${student.lastName}`.trim()
}

/** Return a color class based on pass/fail */
export function passColor(passed) {
  return passed ? 'text-green-600' : 'text-red-500'
}

/** Return a bg color class based on pass/fail */
export function passBgColor(passed) {
  return passed ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
}
