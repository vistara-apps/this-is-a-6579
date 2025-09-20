import React from 'react'
import { BookOpen, ExternalLink } from 'lucide-react'

const RunbookViewer = ({ runbook }) => {
  return (
    <div className="bg-surface rounded-lg p-6 border border-gray-700">
      <div className="flex items-center space-x-2 mb-4">
        <BookOpen className="w-5 h-5 text-accent" />
        <h3 className="text-lg font-semibold text-text-primary">Remediation Steps</h3>
      </div>
      
      <div className="space-y-4">
        {runbook.steps.map((step, index) => (
          <div key={index} className="flex space-x-4">
            <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-sm font-medium text-white">
              {index + 1}
            </div>
            <div className="flex-1">
              <p className="text-text-primary">{step}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-700">
        <button className="inline-flex items-center space-x-2 text-primary hover:text-blue-400 transition-colors">
          <ExternalLink className="w-4 h-4" />
          <span>View Full Documentation</span>
        </button>
      </div>
    </div>
  )
}

export default RunbookViewer