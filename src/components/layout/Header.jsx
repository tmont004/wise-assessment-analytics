import { Bell } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function Header({ title, subtitle }) {
  const { filteredStudents } = useApp()

  return (
    <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-gray-100 px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-xl font-bold text-gray-900 leading-tight">{title}</h1>
        {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-400 hidden sm:block">
          {filteredStudents.length} student{filteredStudents.length !== 1 ? 's' : ''} in view
        </span>
        <button className="relative p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
          <Bell size={18} />
        </button>
      </div>
    </header>
  )
}
