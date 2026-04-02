import { FileQuestion } from 'lucide-react'

export default function EmptyState({ icon: Icon = FileQuestion, title = 'No data', message, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <Icon size={40} className="text-gray-300 mb-3" />
      <p className="text-base font-semibold text-gray-500">{title}</p>
      {message && <p className="text-sm text-gray-400 mt-1 max-w-xs">{message}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
