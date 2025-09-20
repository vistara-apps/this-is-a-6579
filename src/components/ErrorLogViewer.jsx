import React from 'react'
import { Terminal, Copy } from 'lucide-react'

const ErrorLogViewer = ({ logs, title = "Error Logs" }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(logs)
  }

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-700">
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-text-secondary" />
          <span className="text-sm font-medium text-text-primary">{title}</span>
        </div>
        <button
          onClick={copyToClipboard}
          className="p-1 rounded hover:bg-gray-700 transition-colors"
        >
          <Copy className="w-4 h-4 text-text-secondary" />
        </button>
      </div>
      <div className="p-4 max-h-64 overflow-y-auto">
        <pre className="text-sm text-red-400 font-mono whitespace-pre-wrap">
          {logs}
        </pre>
      </div>
    </div>
  )
}

export default ErrorLogViewer