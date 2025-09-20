import React, { useState } from 'react'
import DashboardCard from '../components/DashboardCard'
import DeploymentStatusBadge from '../components/DeploymentStatusBadge'
import ErrorLogViewer from '../components/ErrorLogViewer'
import RunbookViewer from '../components/RunbookViewer'
import NotificationBanner from '../components/NotificationBanner'
import { RefreshCw, GitCommit, Clock, ExternalLink, AlertTriangle } from 'lucide-react'

const Dashboard = ({ deployments }) => {
  const [selectedDeployment, setSelectedDeployment] = useState(null)
  const [showNotification, setShowNotification] = useState(true)

  const stats = {
    total: deployments.length,
    success: deployments.filter(d => d.status === 'success').length,
    failed: deployments.filter(d => d.status === 'failed').length,
    inProgress: deployments.filter(d => d.status === 'in-progress').length
  }

  const failedDeployments = deployments.filter(d => d.status === 'failed')

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString()
  }

  const formatDuration = (start, end) => {
    if (!end) return 'Running...'
    const duration = new Date(end) - new Date(start)
    return `${Math.floor(duration / 1000)}s`
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Notification Banner */}
      {showNotification && failedDeployments.length > 0 && (
        <NotificationBanner
          type="error"
          message={`${failedDeployments.length} deployment${failedDeployments.length > 1 ? 's' : ''} failed and require attention`}
          onClose={() => setShowNotification(false)}
        />
      )}

      {/* Hero Section */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Real-time Deployment Monitoring
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Monitor your deployments across all platforms. Get instant alerts, automated triage, and contextual remediation steps.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard title="Total Deployments" className="text-center">
          <div className="text-3xl font-bold text-primary">{stats.total}</div>
        </DashboardCard>
        
        <DashboardCard title="Successful" className="text-center">
          <div className="text-3xl font-bold text-green-400">{stats.success}</div>
        </DashboardCard>
        
        <DashboardCard title="Failed" className="text-center">
          <div className="text-3xl font-bold text-error">{stats.failed}</div>
        </DashboardCard>
        
        <DashboardCard title="In Progress" className="text-center">
          <div className="text-3xl font-bold text-accent">{stats.inProgress}</div>
        </DashboardCard>
      </div>

      {/* Recent Deployments */}
      <DashboardCard 
        title="Recent Deployments" 
        action={
          <button className="p-2 rounded-lg hover:bg-gray-700 transition-colors">
            <RefreshCw className="w-4 h-4 text-text-secondary" />
          </button>
        }
      >
        <div className="space-y-4">
          {deployments.slice(0, 6).map((deployment) => (
            <div
              key={deployment.deploymentId}
              className="flex items-center justify-between p-4 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors cursor-pointer"
              onClick={() => setSelectedDeployment(deployment)}
            >
              <div className="flex items-center space-x-4">
                <DeploymentStatusBadge status={deployment.status} />
                <div>
                  <h4 className="font-medium text-text-primary">{deployment.projectId}</h4>
                  <div className="flex items-center space-x-2 text-sm text-text-secondary">
                    <GitCommit className="w-3 h-3" />
                    <span>{deployment.commitHash.substring(0, 8)}</span>
                    <span>•</span>
                    <span>{deployment.platform}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <Clock className="w-3 h-3" />
                  <span>{formatTime(deployment.startTime)}</span>
                </div>
                <div className="text-xs text-text-secondary mt-1">
                  {formatDuration(deployment.startTime, deployment.endTime)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </DashboardCard>

      {/* Deployment Details Modal */}
      {selectedDeployment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-text-primary">
                Deployment Details
              </h2>
              <button
                onClick={() => setSelectedDeployment(null)}
                className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Deployment Info */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Deployment Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Status:</span>
                      <DeploymentStatusBadge status={selectedDeployment.status} />
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Project:</span>
                      <span className="text-text-primary">{selectedDeployment.projectId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Platform:</span>
                      <span className="text-text-primary">{selectedDeployment.platform}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Commit:</span>
                      <span className="text-text-primary font-mono">{selectedDeployment.commitHash}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Duration:</span>
                      <span className="text-text-primary">
                        {formatDuration(selectedDeployment.startTime, selectedDeployment.endTime)}
                      </span>
                    </div>
                  </div>
                </div>

                {selectedDeployment.status === 'failed' && selectedDeployment.errorDetails && (
                  <ErrorLogViewer logs={selectedDeployment.errorDetails} />
                )}
              </div>

              {/* Runbook */}
              {selectedDeployment.status === 'failed' && (
                <RunbookViewer
                  runbook={{
                    steps: [
                      "Check the error logs for specific error messages",
                      "Verify that all environment variables are properly configured",
                      "Ensure all dependencies are correctly installed",
                      "Test the build process locally",
                      "Check for any breaking changes in recent commits",
                      "Rollback to the previous working deployment if necessary"
                    ]
                  }}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard