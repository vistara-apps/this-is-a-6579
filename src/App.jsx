import React, { useState, useEffect } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Integrations from './pages/Integrations'
import Runbooks from './pages/Runbooks'
import { mockDeployments, mockIntegrations } from './data/mockData'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [deployments, setDeployments] = useState(mockDeployments)
  const [integrations, setIntegrations] = useState(mockIntegrations)

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDeployments(prev => prev.map(deployment => {
        if (deployment.status === 'in-progress' && Math.random() > 0.7) {
          return {
            ...deployment,
            status: Math.random() > 0.3 ? 'success' : 'failed',
            endTime: new Date().toISOString()
          }
        }
        return deployment
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard deployments={deployments} />
      case 'integrations':
        return <Integrations integrations={integrations} setIntegrations={setIntegrations} />
      case 'runbooks':
        return <Runbooks />
      default:
        return <Dashboard deployments={deployments} />
    }
  }

  return (
    <AppShell currentPage={currentPage} setCurrentPage={setCurrentPage}>
      {renderPage()}
    </AppShell>
  )
}

export default App