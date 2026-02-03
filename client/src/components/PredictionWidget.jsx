import React from 'react'
import { TrendingUp, TrendingDown, Clock, Package } from 'lucide-react'

const PredictionWidget = ({ prediction }) => {
  const getPredictionIcon = (type) => {
    switch (type) {
      case 'inventory_depletion':
        return <Package className="text-orange-400" size={16} />
      case 'demand_forecast':
        return <TrendingUp className="text-green-400" size={16} />
      case 'spending_pattern':
        return <TrendingDown className="text-blue-400" size={16} />
      default:
        return <Clock className="text-gray-400" size={16} />
    }
  }

  const getUrgencyColor = (days) => {
    if (days <= 3) return 'text-red-400'
    if (days <= 7) return 'text-orange-400'
    if (days <= 14) return 'text-yellow-400'
    return 'text-green-400'
  }

  const formatTimeframe = (prediction) => {
    if (prediction.predictedDepletionDays) {
      return `${prediction.predictedDepletionDays} days`
    }
    if (prediction.period) {
      return prediction.period.replace('_', ' ')
    }
    return 'Soon'
  }

  return (
    <div className="p-3 bg-dark-700 rounded-lg border border-dark-600">
      <div className="flex items-start space-x-2">
        {getPredictionIcon(prediction.type)}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-white truncate">
            {prediction.itemName || 'General Prediction'}
          </p>
          <p className="text-xs text-dark-300 mt-1">
            {prediction.category && (
              <span className="capitalize">{prediction.category} • </span>
            )}
            <span className={getUrgencyColor(prediction.predictedDepletionDays)}>
              {formatTimeframe(prediction)}
            </span>
          </p>
          <div className="flex items-center justify-between mt-2">
            <div className="flex-1 bg-dark-600 rounded-full h-1">
              <div
                className="bg-primary-500 h-1 rounded-full transition-all duration-500"
                style={{ width: `${(prediction.confidence || 0) * 100}%` }}
              />
            </div>
            <span className="text-xs text-dark-400 ml-2">
              {((prediction.confidence || 0) * 100).toFixed(0)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PredictionWidget