import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Users, BookOpen, BarChart2, Settings, GraduationCap } from 'lucide-react'
import clsx from 'clsx'

const nav = [
  { to: '/',            icon: LayoutDashboard, label: 'Dashboard'    },
  { to: '/cohorts',     icon: BookOpen,        label: 'Cohorts'      },
  { to: '/students',    icon: Users,           label: 'Students'     },
  { to: '/demographics',icon: BarChart2,       label: 'Demographics' },
  { to: '/settings',    icon: Settings,        label: 'Settings'     },
]

export default function Sidebar() {
  return (
    <aside className="w-56 flex-shrink-0 bg-wise-blue text-white flex flex-col h-screen sticky top-0">
      {/* Brand */}
      <div className="px-5 py-6 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="bg-wise-gold rounded-lg p-1.5">
            <GraduationCap size={20} className="text-wise-blue" />
          </div>
          <div>
            <p className="text-sm font-bold leading-tight">W!SE Analytics</p>
            <p className="text-xs text-blue-200 leading-tight">Financial Literacy</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {nav.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors',
              isActive
                ? 'bg-white/15 text-white'
                : 'text-blue-200 hover:bg-white/10 hover:text-white'
            )}
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-5 py-4 border-t border-white/10 text-xs text-blue-300">
        <p className="font-medium">Taylor Montgomery</p>
        <p>Lincoln High School</p>
      </div>
    </aside>
  )
}
