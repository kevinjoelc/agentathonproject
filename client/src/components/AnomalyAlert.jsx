import React from 'react'
import { AlertTriangle, AlertCircle, Info, CheckCircle } from 'lucide-react'

const AnomalyAlert = ({ anomaly }) => {
  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="text-red-400" size={16} />
      case 'high':
        return <AlertCircle className="text-orange-400" size={16} />
      case 'medium':
        return <Info className="text-yellow-400" size={16} />
      default:
        return <CheckCircle className="text-blue-400" size={16} />
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'border-red-500/20 bg-red-500/10'
      case 'high':
        return 'border-orange-500/20 bg-orange-500/10'
      case 'medium':
        return 'border-yellow-500/20 bg-yellow-500/10'
      default:
        return 'border-blue-500/20 bg-blue-500/10'
    }
  }

  return (
    <div className={`p-3 rounded-lg border ${getSeverityColor(anomaly.severity)}`}>
      <div className="flex items-start space-x-2">
        {getSeverityIcon(anomaly.severity)}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-white truncate">
            {anomaly.type.replace('_', ' ').toUpperCase()}
          </p>
          <p className="text-xs text-dark-300 mt-1">
            {anomaly.description}
          </p>
          {anomaly.bill && (
            <p className="text-xs text-dark-400 mt-1">
              {anomaly.bill.shopName} - ${anomaly.bill.amount}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default AnomalyAlert