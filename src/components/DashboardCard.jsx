import React from 'react'

const DashboardCard = ({ title, children, className = '', action = null }) => {
  return (
    <div className={`bg-surface rounded-lg p-6 shadow-card ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  )
}

export default DashboardCard