import { useState } from 'react'
import { Upload } from 'lucide-react'
import Header from '../components/layout/Header'
import FilterBar from '../components/common/FilterBar'
import StudentTable from '../components/students/StudentTable'
import ImportModal from '../components/students/ImportModal'

export default function StudentsPage() {
  const [showImport, setShowImport] = useState(false)

  return (
    <>
      <Header title="Students" subtitle="All students across active cohorts" />
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <FilterBar />
          <button
            onClick={() => setShowImport(true)}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-wise-blue text-white hover:bg-blue-900"
          >
            <Upload size={15} /> Import CSV
          </button>
        </div>
        <StudentTable />
      </div>
      <ImportModal open={showImport} onClose={() => setShowImport(false)} />
    </>
  )
}
