import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true)
  const location = useLocation()
  const { user } = useAuth()

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: '📊' },
    { label: 'Tasks', path: '/tasks', icon: '✓' },
    { label: 'Learning', path: '/learning', icon: '📚' },
    { label: 'Collaboration', path: '/collaboration', icon: '💬' },
    { label: 'AI Assistant', path: '/ai', icon: '🤖' },
  ]

  // Add admin panel if user is manager
  if (user?.role === 'Manager' || user?.role === 'Trainer') {
    menuItems.push({ label: 'Admin', path: '/admin', icon: '⚙️' })
  }

  const isActive = (path) => location.pathname === path

  return (
    <aside className={`relative bg-gray-900 text-white transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'} min-h-screen shadow-lg`}>
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        {isOpen && <h2 className="text-lg font-bold text-blue-400">Menu</h2>}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 hover:bg-gray-800 rounded"
        >
          {isOpen ? '←' : '→'}
        </button>
      </div>

      <nav className="mt-6 space-y-2 px-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`
              flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
              ${isActive(item.path) 
                ? 'bg-blue-600 text-white' 
                : 'text-gray-300 hover:bg-gray-800'
              }
            `}
          >
            <span className="text-xl">{item.icon}</span>
            {isOpen && <span className="font-medium">{item.label}</span>}
          </Link>
        ))}
      </nav>

      <div className="absolute bottom-4 left-0 right-0 px-2">
        <div className={`bg-gray-800 rounded-lg p-3 ${!isOpen && 'text-center'}`}>
          {isOpen ? (
            <div>
              <p className="text-xs text-gray-400">Current User</p>
              <p className="text-sm font-semibold text-gray-200 truncate">{user?.name || 'Guest'}</p>
              <p className="text-xs text-gray-400">{user?.role || 'User'}</p>
            </div>
          ) : (
            <p className="text-2xl">{user?.name?.charAt(0).toUpperCase() || 'U'}</p>
          )}
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
