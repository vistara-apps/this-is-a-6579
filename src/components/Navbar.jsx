import React from 'react'
import { Shield, Bell, Settings, User } from 'lucide-react'

const Navbar = () => {
  return (
    <nav className="bg-surface border-b border-gray-700 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Shield className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-bold text-text-primary">DeployGuard</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-md hover:bg-gray-700 transition-colors">
            <Bell className="w-5 h-5 text-text-secondary" />
          </button>
          <button className="p-2 rounded-md hover:bg-gray-700 transition-colors">
            <Settings className="w-5 h-5 text-text-secondary" />
          </button>
          <button className="p-2 rounded-md hover:bg-gray-700 transition-colors">
            <User className="w-5 h-5 text-text-secondary" />
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar