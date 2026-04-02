import Header from '../components/layout/Header'
import { useApp } from '../context/AppContext'
import { WISE_TOTAL_QUESTIONS, WISE_PASSING_SCORE, WISE_CATEGORIES } from '../data/constants'

export default function SettingsPage() {
  const { cohorts, students } = useApp()

  return (
    <>
      <Header title="Settings" subtitle="App configuration and data info" />
      <div className="p-6 space-y-6 max-w-2xl">

        {/* Assessment info */}
        <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
          <h2 className="font-semibold text-gray-900 mb-4">W!SE Assessment Configuration</h2>
          <dl className="space-y-3 text-sm">
            <Row label="Total Questions">{WISE_TOTAL_QUESTIONS}</Row>
            <Row label="Passing Score">{WISE_PASSING_SCORE} / {WISE_TOTAL_QUESTIONS} (70%)</Row>
            <Row label="Content Categories">{WISE_CATEGORIES.length}</Row>
          </dl>
          <div className="mt-4 border-t border-gray-100 pt-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Category Breakdown</p>
            <ul className="space-y-1.5">
              {WISE_CATEGORIES.map(c => (
                <li key={c.id} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: c.color }} />
                    {c.label}
                  </span>
                  <span className="text-gray-500 font-mono">{c.questions} questions</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Data summary */}
        <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Data Summary</h2>
          <dl className="space-y-3 text-sm">
            <Row label="Total Cohorts">{cohorts.length}</Row>
            <Row label="Total Students">{students.length}</Row>
          </dl>
        </section>

        {/* About */}
        <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
          <h2 className="font-semibold text-gray-900 mb-2">About</h2>
          <p className="text-sm text-gray-600">
            W!SE Analytics Dashboard — built for teachers to analyze student performance on the
            W!SE Financial Literacy Certification exam. This tool is not affiliated with W!SE Inc.
          </p>
          <p className="text-xs text-gray-400 mt-3">v0.1.0</p>
        </section>
      </div>
    </>
  )
}

function Row({ label, children }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-gray-500">{label}</dt>
      <dd className="font-semibold text-gray-900">{children}</dd>
    </div>
  )
}
