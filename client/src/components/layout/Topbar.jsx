import { useAuth } from '../../hooks/useAuth.js'
import { Link } from 'react-router-dom'
import { Menu, Search, Bell, Circle, User } from 'lucide-react'

export const Topbar = ({ onLogout }) => {
  const { user } = useAuth()

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-4">
          <button className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100">
            <Menu className="w-5 h-5" />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-indigo-600 rounded flex items-center justify-center text-white font-bold">
              O
            </div>
            <span className="font-bold text-lg text-gray-900 tracking-tight">LearnHub</span>
          </Link>
        </div>
        <div className="flex items-center gap-3 hidden md:flex">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-300 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <button className="relative p-2 rounded-lg text-gray-600 hover:bg-gray-100">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden sm:block text-sm text-gray-700">{user.name}</span>
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-medium text-xs">
                {user.name ? user.name.split(' ').map((n) => n[0]).join('') : 'U'}
              </div>
            </>
          ) : (
            <div className="flex gap-2">
              <button className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">
                Log in
              </button>
              <button className="px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700">
                Get started
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
