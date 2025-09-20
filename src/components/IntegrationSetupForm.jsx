import React, { useState } from 'react'
import { Plus, Check } from 'lucide-react'

const IntegrationSetupForm = ({ onAddIntegration }) => {
  const [selectedPlatform, setSelectedPlatform] = useState('')
  const [apiKey, setApiKey] = useState('')
  const [projectIds, setProjectIds] = useState('')

  const platforms = [
    { id: 'vercel', name: 'Vercel', logo: '▲' },
    { id: 'netlify', name: 'Netlify', logo: '🚀' },
    { id: 'github', name: 'GitHub', logo: '🐙' },
    { id: 'heroku', name: 'Heroku', logo: '🟪' },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!selectedPlatform || !apiKey) return

    const newIntegration = {
      id: Date.now().toString(),
      type: selectedPlatform,
      status: 'connected',
      projectCount: projectIds.split(',').filter(id => id.trim()).length || 1,
      credentials: apiKey,
      projectIds: projectIds.split(',').map(id => id.trim()).filter(Boolean)
    }

    onAddIntegration(newIntegration)
    
    // Reset form
    setSelectedPlatform('')
    setApiKey('')
    setProjectIds('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-text-primary mb-3">
          Select Platform
        </label>
        <div className="grid grid-cols-2 gap-3">
          {platforms.map((platform) => (
            <button
              key={platform.id}
              type="button"
              onClick={() => setSelectedPlatform(platform.id)}
              className={`p-4 rounded-lg border-2 transition-colors ${
                selectedPlatform === platform.id
                  ? 'border-primary bg-primary/10'
                  : 'border-gray-600 hover:border-gray-500'
              }`}
            >
              <div className="text-center">
                <div className="text-2xl mb-2">{platform.logo}</div>
                <div className="font-medium text-text-primary">{platform.name}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          API Key / Token
        </label>
        <input
          type="password"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          placeholder="Enter your API key or access token"
          className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:border-primary focus:outline-none text-text-primary"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Project IDs (comma-separated, optional)
        </label>
        <input
          type="text"
          value={projectIds}
          onChange={(e) => setProjectIds(e.target.value)}
          placeholder="project-1, project-2, project-3"
          className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:border-primary focus:outline-none text-text-primary"
        />
      </div>

      <button
        type="submit"
        disabled={!selectedPlatform || !apiKey}
        className="w-full bg-primary hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
      >
        <Plus className="w-4 h-4" />
        <span>Add Integration</span>
      </button>
    </form>
  )
}

export default IntegrationSetupForm