import React from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

const AppShell = ({ children, currentPage, setCurrentPage }) => {
  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <Navbar />
      <div className="flex">
        <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default AppShell