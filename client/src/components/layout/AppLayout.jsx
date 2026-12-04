import { Sidebar } from './Sidebar.jsx'
import { Topbar } from './Topbar.jsx'
import { Outlet, useNavigate } from 'react-router-dom'

export const AppLayout = () => {
  const navigate = useNavigate()

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar onLogout={() => navigate('/login')} />
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
