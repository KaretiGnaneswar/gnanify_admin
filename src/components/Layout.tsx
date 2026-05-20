import { Outlet, Link, useLocation } from 'react-router-dom'
import { 
  FiHome, 
  FiUsers, 
  FiBookOpen, 
  FiFileText, 
  FiCode, 
  FiTrendingUp, 
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiUser
} from 'react-icons/fi'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getRoleDisplayName } from '../utils/roles'

function buildSsoUrl(baseUrl: string) {
  const token = localStorage.getItem('auth_token')
  if (!token) return baseUrl
  return `${baseUrl.replace(/\/$/, '')}?token=${encodeURIComponent(token)}`
}

function PlatformLinks() {
  const beta = import.meta.env.VITE_BETA_URL || 'http://localhost:5173'
  const learn = import.meta.env.VITE_LEARN_URL || 'http://localhost:3001'
  const contributor = import.meta.env.VITE_CONTRIBUTOR_STUDIO_URL || 'http://localhost:5174'
  const links = [
    { label: 'Main App (Beta)', href: buildSsoUrl(beta) },
    { label: 'Learn', href: buildSsoUrl(learn) },
    { label: 'Contributor Studio', href: buildSsoUrl(contributor) },
  ]
  return (
    <div className="px-4 py-3 border-t border-gray-200 space-y-1">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide px-3">Apps</p>
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          className="block px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg"
        >
          {l.label} →
        </a>
      ))}
    </div>
  )
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: FiHome },
  { name: 'Users', href: '/users', icon: FiUsers },
  { name: 'Courses', href: '/courses', icon: FiBookOpen },
  { name: 'Learn', href: '/learn', icon: FiBookOpen },
  { name: 'Blogs', href: '/blogs', icon: FiFileText },
  { name: 'Problems', href: '/problems', icon: FiCode },
  { name: 'Analytics', href: '/analytics', icon: FiTrendingUp },
  { name: 'Settings', href: '/settings', icon: FiSettings },
]

export default function Layout() {
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 flex w-64 flex-col bg-white shadow-xl">
          <div className="flex h-16 items-center justify-between px-4">
            <h1 className="text-xl font-bold text-gray-900">Gnanify Admin</h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <FiX className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex-1 px-4 py-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
          <PlatformLinks />
          <div className="border-t border-gray-200 p-4 space-y-3">
            {user && (
              <div className="flex items-center px-3 py-2 text-sm text-gray-600">
                <FiUser className="mr-3 h-5 w-5" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{user.name || user.email}</p>
                  <p className="text-xs text-gray-500">{getRoleDisplayName(user.role)}</p>
                </div>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="flex w-full items-center px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <FiLogOut className="mr-3 h-5 w-5" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-grow bg-white border-r border-gray-200">
          <div className="flex h-16 items-center px-4">
            <h1 className="text-xl font-bold text-gray-900">Gnanify Admin</h1>
          </div>
          <nav className="flex-1 px-4 py-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
          <PlatformLinks />
          <div className="border-t border-gray-200 p-4 space-y-3">
            {user && (
              <div className="flex items-center px-3 py-2 text-sm text-gray-600">
                <FiUser className="mr-3 h-5 w-5" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{user.name || user.email}</p>
                  <p className="text-xs text-gray-500">{getRoleDisplayName(user.role)}</p>
                </div>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="flex w-full items-center px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <FiLogOut className="mr-3 h-5 w-5" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
          <button
            type="button"
            className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <FiMenu className="h-6 w-6" />
          </button>
          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex flex-1"></div>
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              <div className="text-sm text-gray-500">
                Admin Panel
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
