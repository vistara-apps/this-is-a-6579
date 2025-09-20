import React from 'react'
import { CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react'

const DeploymentStatusBadge = ({ status, variant = 'default' }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'success':
        return {
          icon: CheckCircle,
          text: 'Success',
          className: 'bg-green-500/20 text-green-400 border-green-500/30'
        }
      case 'failed':
        return {
          icon: XCircle,
          text: 'Failed',
          className: 'bg-error/20 text-error border-error/30'
        }
      case 'in-progress':
        return {
          icon: Clock,
          text: 'In Progress',
          className: 'bg-accent/20 text-accent border-accent/30'
        }
      case 'pending':
        return {
          icon: AlertCircle,
          text: 'Pending',
          className: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
        }
      default:
        return {
          icon: AlertCircle,
          text: 'Unknown',
          className: 'bg-gray-500/20 text-gray-400 border-gray-500/30'
        }
    }
  }

  const config = getStatusConfig()
  const Icon = config.icon

  return (
    <span className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium border ${config.className}`}>
      <Icon className="w-4 h-4" />
      <span>{config.text}</span>
    </span>
  )
}

export default DeploymentStatusBadge