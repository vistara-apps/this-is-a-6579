import React from 'react'
import { LayoutDashboard, Settings, BookOpen, GitBranch } from 'lucide-react'

const Sidebar = ({ currentPage, setCurrentPage }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'integrations', icon: Settings, label: 'Integrations' },
    { id: 'runbooks', icon: BookOpen, label: 'Runbooks' },
  ]

  return (
    <aside className="fixed left-0 top-16 w-64 h-full bg-surface border-r border-gray-700 p-4 hidden lg:block">
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-primary text-white' 
                  : 'text-text-secondary hover:bg-gray-700 hover:text-text-primary'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar