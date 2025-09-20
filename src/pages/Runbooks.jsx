import React, { useState } from 'react'
import DashboardCard from '../components/DashboardCard'
import RunbookViewer from '../components/RunbookViewer'
import { BookOpen, Plus, Search, Tag } from 'lucide-react'

const Runbooks = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRunbook, setSelectedRunbook] = useState(null)

  const runbooks = [
    {
      id: 1,
      title: "Build Failure Resolution",
      errorSignature: "Build failed with exit code 1",
      tags: ["build", "ci/cd"],
      steps: [
        "Check the build logs for specific error messages",
        "Verify that all dependencies are properly listed in package.json",
        "Ensure Node.js version compatibility",
        "Clear cache and retry the build process",
        "Check for TypeScript compilation errors if applicable"
      ],
      usageCount: 24
    },
    {
      id: 2,
      title: "Environment Variable Issues",
      errorSignature: "Missing environment variables",
      tags: ["env", "config"],
      steps: [
        "Verify all required environment variables are set",
        "Check variable names for typos",
        "Ensure variables are properly configured in deployment platform",
        "Test locally with same environment configuration",
        "Validate environment-specific settings"
      ],
      usageCount: 18
    },
    {
      id: 3,
      title: "Database Connection Failures",
      errorSignature: "Connection timeout / Database unreachable",
      tags: ["database", "connection"],
      steps: [
        "Check database server status and availability",
        "Verify connection string and credentials",
        "Test network connectivity between application and database",
        "Check for firewall or security group restrictions",
        "Validate database permissions for the application user"
      ],
      usageCount: 12
    },
    {
      id: 4,
      title: "Memory Limit Exceeded",
      errorSignature: "Out of memory / Heap limit exceeded",
      tags: ["performance", "memory"],
      steps: [
        "Analyze memory usage patterns in the application",
        "Identify potential memory leaks",
        "Optimize heavy operations and data structures",
        "Increase memory allocation if necessary",
        "Implement memory monitoring and alerts"
      ],
      usageCount: 8
    }
  ]

  const filteredRunbooks = runbooks.filter(runbook =>
    runbook.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    runbook.errorSignature.toLowerCase().includes(searchTerm.toLowerCase()) ||
    runbook.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Runbooks</h1>
          <p className="text-text-secondary mt-2">
            Automated remediation guides for common deployment issues
          </p>
        </div>
        <button className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Create Runbook</span>
        </button>
      </div>

      {/* Search */}
      <DashboardCard title="Search Runbooks">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
          <input
            type="text"
            placeholder="Search by title, error signature, or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:border-primary focus:outline-none text-text-primary"
          />
        </div>
      </DashboardCard>

      {/* Runbooks List */}
      <DashboardCard title="Available Runbooks">
        <div className="space-y-4">
          {filteredRunbooks.map((runbook) => (
            <div
              key={runbook.id}
              className="bg-gray-800 rounded-lg p-4 hover:bg-gray-750 transition-colors cursor-pointer"
              onClick={() => setSelectedRunbook(runbook)}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-text-primary">{runbook.title}</h3>
                <span className="text-sm text-text-secondary">
                  Used {runbook.usageCount} times
                </span>
              </div>
              
              <p className="text-sm text-text-secondary mb-3">
                {runbook.errorSignature}
              </p>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Tag className="w-3 h-3 text-text-secondary" />
                  <div className="flex space-x-2">
                    {runbook.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <BookOpen className="w-3 h-3" />
                  <span>{runbook.steps.length} steps</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </DashboardCard>

      {/* Runbook Detail Modal */}
      {selectedRunbook && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-text-primary">
                {selectedRunbook.title}
              </h2>
              <button
                onClick={() => setSelectedRunbook(null)}
                className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="mb-4">
              <h3 className="text-sm font-medium text-text-secondary mb-2">Error Signature</h3>
              <p className="text-text-primary bg-gray-800 p-3 rounded-lg font-mono text-sm">
                {selectedRunbook.errorSignature}
              </p>
            </div>

            <div className="mb-6">
              <div className="flex items-center space-x-4 text-sm text-text-secondary">
                <span>Used {selectedRunbook.usageCount} times</span>
                <span>•</span>
                <div className="flex space-x-2">
                  {selectedRunbook.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <RunbookViewer runbook={selectedRunbook} />
          </div>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard title="Total Runbooks" className="text-center">
          <div className="text-3xl font-bold text-primary">{runbooks.length}</div>
        </DashboardCard>
        
        <DashboardCard title="Most Used" className="text-center">
          <div className="text-3xl font-bold text-accent">
            {Math.max(...runbooks.map(r => r.usageCount))}
          </div>
          <p className="text-sm text-text-secondary mt-1">times this month</p>
        </DashboardCard>
        
        <DashboardCard title="Success Rate" className="text-center">
          <div className="text-3xl font-bold text-green-400">94%</div>
          <p className="text-sm text-text-secondary mt-1">incidents resolved</p>
        </DashboardCard>
      </div>
    </div>
  )
}

export default Runbooks