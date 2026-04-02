import { useState } from 'react'
import Modal from '../common/Modal'
import { useApp } from '../../context/AppContext'

const COLORS = ['#1a3a5c','#2980b9','#27ae60','#f5a623','#8e44ad','#e74c3c','#16a085','#e67e22']

const empty = {
  name: '', school: 'Lincoln High School', teacher: 'Taylor Montgomery',
  year: '', period: '', course: 'Economics / Personal Finance',
  testDate: '', color: COLORS[0],
}

export default function AddCohortModal({ open, onClose }) {
  const { addCohort } = useApp()
  const [form, setForm] = useState(empty)

  function set(key, value) {
    setForm(f => ({ ...f, [key]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const id = `c${Date.now()}`
    addCohort({ ...form, id, period: parseInt(form.period, 10) || form.period })
    setForm(empty)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Add New Cohort">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Cohort Name *" required>
          <input className={input} value={form.name} onChange={e => set('name', e.target.value)} placeholder="Period 1 — 2025–26" required />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="School Year *" required>
            <input className={input} value={form.year} onChange={e => set('year', e.target.value)} placeholder="2025-26" required />
          </Field>
          <Field label="Period">
            <input className={input} value={form.period} onChange={e => set('period', e.target.value)} placeholder="1" type="number" min="1" />
          </Field>
        </div>
        <Field label="Course Name">
          <input className={input} value={form.course} onChange={e => set('course', e.target.value)} />
        </Field>
        <Field label="School">
          <input className={input} value={form.school} onChange={e => set('school', e.target.value)} />
        </Field>
        <Field label="Teacher">
          <input className={input} value={form.teacher} onChange={e => set('teacher', e.target.value)} />
        </Field>
        <Field label="Test Date">
          <input className={input} type="date" value={form.testDate} onChange={e => set('testDate', e.target.value)} />
        </Field>
        <Field label="Color">
          <div className="flex gap-2 flex-wrap">
            {COLORS.map(c => (
              <button key={c} type="button" onClick={() => set('color', c)}
                className="w-7 h-7 rounded-full border-2 transition-transform hover:scale-110"
                style={{ backgroundColor: c, borderColor: form.color === c ? '#000' : 'transparent' }}
              />
            ))}
          </div>
        </Field>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50">Cancel</button>
          <button type="submit" className="px-4 py-2 text-sm rounded-xl bg-wise-blue text-white font-semibold hover:bg-blue-900">Add Cohort</button>
        </div>
      </form>
    </Modal>
  )
}

function Field({ label, children, required }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-700 mb-1">{label}{required && ' *'}</label>
      {children}
    </div>
  )
}

const input = 'w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
