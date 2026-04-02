import clsx from 'clsx'

export default function StatCard({ label, value, sub, icon: Icon, accent = 'blue', className }) {
  const accentMap = {
    blue:  'bg-wise-blue  text-white',
    green: 'bg-wise-green text-white',
    gold:  'bg-wise-gold  text-white',
    red:   'bg-wise-red   text-white',
    gray:  'bg-gray-200   text-gray-700',
  }

  return (
    <div className={clsx('rounded-xl border border-gray-200 bg-white shadow-sm p-5 flex gap-4 items-start', className)}>
      {Icon && (
        <div className={clsx('rounded-lg p-2.5 flex-shrink-0', accentMap[accent])}>
          <Icon size={20} />
        </div>
      )}
      <div className="min-w-0">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide truncate">{label}</p>
        <p className="text-2xl font-bold text-gray-900 mt-0.5 leading-tight">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}
