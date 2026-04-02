import { useState, useRef } from 'react'
import { Upload, Download, AlertCircle, CheckCircle } from 'lucide-react'
import Modal from '../common/Modal'
import { useApp } from '../../context/AppContext'
import { parseWiseCSV, csvTemplate } from '../../utils/csvParser'

export default function ImportModal({ open, onClose, cohortId }) {
  const { addStudents } = useApp()
  const [status,  setStatus]  = useState(null)   // null | 'parsing' | 'done' | 'error'
  const [message, setMessage] = useState('')
  const [count,   setCount]   = useState(0)
  const fileRef = useRef()

  function downloadTemplate() {
    const blob = new Blob([csvTemplate()], { type: 'text/csv' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href = url; a.download = 'wise_import_template.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  async function handleFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setStatus('parsing')
    try {
      const text     = await file.text()
      const students = parseWiseCSV(text, cohortId ?? `import-${Date.now()}`)
      addStudents(students)
      setCount(students.length)
      setStatus('done')
      setMessage(`Successfully imported ${students.length} student${students.length !== 1 ? 's' : ''}.`)
    } catch (err) {
      setStatus('error')
      setMessage(err.message)
    } finally {
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  function handleClose() {
    setStatus(null); setMessage(''); setCount(0)
    onClose()
  }

  return (
    <Modal open={open} onClose={handleClose} title="Import Students from CSV">
      <div className="space-y-4">
        <p className="text-sm text-gray-600">
          Upload a CSV file exported from your W!SE roster or grade book. Download the template to see the expected format.
        </p>

        <button
          onClick={downloadTemplate}
          className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          <Download size={14} /> Download CSV Template
        </button>

        {/* Drop zone */}
        <label className="block cursor-pointer">
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-blue-300 hover:bg-blue-50 transition-colors">
            <Upload size={28} className="mx-auto text-gray-300 mb-2" />
            <p className="text-sm font-medium text-gray-600">Click to choose a CSV file</p>
            <p className="text-xs text-gray-400 mt-1">or drag and drop here</p>
          </div>
          <input ref={fileRef} type="file" accept=".csv" onChange={handleFile} className="sr-only" />
        </label>

        {/* Status */}
        {status === 'done' && (
          <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 rounded-xl px-4 py-3">
            <CheckCircle size={16} /> {message}
          </div>
        )}
        {status === 'error' && (
          <div className="flex items-start gap-2 text-sm text-red-700 bg-red-50 rounded-xl px-4 py-3">
            <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
            <span>{message}</span>
          </div>
        )}

        <div className="flex justify-end">
          <button onClick={handleClose} className="px-4 py-2 text-sm rounded-xl bg-wise-blue text-white font-semibold hover:bg-blue-900">
            {status === 'done' ? 'Done' : 'Close'}
          </button>
        </div>
      </div>
    </Modal>
  )
}
