import React from 'react'
import { Lightbulb, TrendingUp, AlertCircle, Info } from 'lucide-react'

const InsightCard = ({ insight }) => {
  const getInsightIcon = (type) => {
    switch (type) {
      case 'bill_classification':
        return <Info className="text-blue-400" size={16} />
      case 'category_dominance':
        return <TrendingUp className="text-green-400" size={16} />
      case 'high_value_items':
        return <AlertCircle className="text-yellow-400" size={16} />
      default:
        return <Lightbulb className="text-purple-400" size={16} />
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'warning':
        return 'border-yellow-500/20 bg-yellow-500/5'
      case 'critical':
        return 'border-red-500/20 bg-red-500/5'
      default:
        return 'border-blue-500/20 bg-blue-500/5'
    }
  }

  // Handle both insight formats
  const insightData = insight.insights?.[0] || insight

  return (
    <div className={`p-3 rounded-lg border ${getSeverityColor(insightData.severity)}`}>
      <div className="flex items-start space-x-2">
        {getInsightIcon(insightData.type)}
        <div className="flex-1 min-w-0">
          <p className="text-sm text-white">
            {insightData.message}
          </p>
          {insight.shopName && (
            <p className="text-xs text-dark-400 mt-1">
              {insight.shopName} - ${insight.amount}
            </p>
          )}
          <p className="text-xs text-dark-500 mt-1">
            {new Date(insight.date || Date.now()).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  )
}

export default InsightCard