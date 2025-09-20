import React from 'react'
import { AlertTriangle, Info, XCircle, X } from 'lucide-react'

const NotificationBanner = ({ type = 'info', message, onClose }) => {
  const getConfig = () => {
    switch (type) {
      case 'error':
        return {
          icon: XCircle,
          className: 'bg-error/20 border-error/30 text-error'
        }
      case 'warning':
        return {
          icon: AlertTriangle,
          className: 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400'
        }
      default:
        return {
          icon: Info,
          className: 'bg-primary/20 border-primary/30 text-primary'
        }
    }
  }

  const config = getConfig()
  const Icon = config.icon

  return (
    <div className={`p-4 rounded-lg border ${config.className} mb-6`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Icon className="w-5 h-5" />
          <span className="font-medium">{message}</span>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-1 rounded hover:bg-black/20 transition-colors">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}

export default NotificationBanner