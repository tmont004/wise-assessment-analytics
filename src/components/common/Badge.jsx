import clsx from 'clsx'

const variants = {
  pass:    'bg-green-100 text-green-700',
  fail:    'bg-red-100   text-red-600',
  neutral: 'bg-gray-100  text-gray-600',
  blue:    'bg-blue-100  text-blue-700',
  gold:    'bg-yellow-100 text-yellow-700',
}

export default function Badge({ children, variant = 'neutral', className }) {
  return (
    <span className={clsx(
      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
      variants[variant], className
    )}>
      {children}
    </span>
  )
}
