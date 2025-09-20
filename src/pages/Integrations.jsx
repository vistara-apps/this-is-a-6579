import React, { useState } from 'react'
import DashboardCard from '../components/DashboardCard'
import IntegrationSetupForm from '../components/IntegrationSetupForm'
import { Plus, Check, AlertTriangle, ExternalLink, Trash2 } from 'lucide-react'

const Integrations = ({ integrations, setIntegrations }) => {
  const [showAddForm, setShowAddForm] = useState(false)

  const handleAddIntegration = (newIntegration) => {
    setIntegrations(prev => [...prev, newIntegration])
    setShowAddForm(false)
  }

  const handleRemoveIntegration = (integrationId) => {
    setIntegrations(prev => prev.filter(int => int.id !== integrationId))
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
        return <Check className="w-5 h-5 text-green-400" />
      case 'error':
        return <AlertTriangle className="w-5 h-5 text-error" />
      default:
        return <AlertTriangle className="w-5 h-5 text-yellow-400" />
    }
  }

  const getPlatformIcon = (type) => {
    const icons = {
      vercel: '▲',
      netlify: '🚀',
      github: '🐙',
      heroku: '🟪',
      slack: '💬'
    }
    return icons[type] || '⚙️'
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Integrations</h1>
          <p className="text-text-secondary mt-2">
            Connect your deployment platforms and notification services
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Integration</span>
        </button>
      </div>

      {/* Add Integration Form */}
      {showAddForm && (
        <DashboardCard title="Add New Integration">
          <IntegrationSetupForm onAddIntegration={handleAddIntegration} />
        </DashboardCard>
      )}

      {/* Current Integrations */}
      <DashboardCard title="Current Integrations">
        {integrations.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">🔌</div>
            <h3 className="text-lg font-medium text-text-primary mb-2">No integrations yet</h3>
            <p className="text-text-secondary mb-4">
              Connect your first platform to start monitoring deployments
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Add Integration
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {integrations.map((integration) => (
              <div
                key={integration.id}
                className="bg-gray-800 rounded-lg p-4 border border-gray-700"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{getPlatformIcon(integration.type)}</div>
                    <div>
                      <h3 className="font-medium text-text-primary capitalize">{integration.type}</h3>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(integration.status)}
                        <span className="text-sm text-text-secondary capitalize">
                          {integration.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleRemoveIntegration(integration.id)}
                    className="p-1 rounded hover:bg-gray-700 text-text-secondary hover:text-error transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Projects:</span>
                    <span className="text-text-primary">{integration.projectCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Added:</span>
                    <span className="text-text-primary">2 days ago</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-700">
                  <button className="flex items-center space-x-2 text-primary hover:text-blue-400 transition-colors text-sm">
                    <ExternalLink className="w-3 h-3" />
                    <span>Configure</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </DashboardCard>

      {/* Integration Statistics */}
      {integrations.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <DashboardCard title="Total Platforms" className="text-center">
            <div className="text-3xl font-bold text-primary">{integrations.length}</div>
          </DashboardCard>
          
          <DashboardCard title="Connected" className="text-center">
            <div className="text-3xl font-bold text-green-400">
              {integrations.filter(i => i.status === 'connected').length}
            </div>
          </DashboardCard>
          
          <DashboardCard title="Total Projects" className="text-center">
            <div className="text-3xl font-bold text-accent">
              {integrations.reduce((sum, i) => sum + i.projectCount, 0)}
            </div>
          </DashboardCard>
        </div>
      )}
    </div>
  )
}

export default Integrations