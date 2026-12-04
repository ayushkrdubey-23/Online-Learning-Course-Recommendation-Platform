import { useAuth } from '../../hooks/useAuth.js'
import { Link, useNavigate } from 'react-router-dom'
import { LayoutDashboard, GraduationCap, Play, List, BookOpen, BarChart, LogOut, Settings, ShieldCheck } from 'lucide-react'

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/courses', label: 'Browse Courses', icon: GraduationCap },
  { path: '/my-learning', label: 'My Learning', icon: Play },
  { path: '/progress', label: 'Progress', icon: BarChart },
  { path: '/recommendations', label: 'Recommendations', icon: ShieldCheck },
  { path: '/profile', label: 'Profile', icon: Settings },
]

export const Sidebar = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/login')
  }

  return (
    <aside className="w-72 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
          O
        </div>
        <span className="font-bold text-lg text-gray-900 tracking-tight">LearnHub</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => navigate(item.path)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-indigo-50 hover:text-indigo-700"
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Link>
          )
        })}
      </nav>
      <div className="p-4 border-t border-gray-200">
        <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Account
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
        {user && (
          <div className="mt-3 px-3 py-2 text-xs text-gray-500">
            {user.role}
          </div>
        )}
      </div>
    </aside>
  )
}
