import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  FileText, 
  Calendar, 
  DollarSign, 
  CheckCircle, 
  AlertTriangle,
  Edit,
  Save,
  X
} from 'lucide-react'
import { billService } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'

const BillDetail = () => {
  const { id } = useParams()
  const [bill, setBill] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [editData, setEditData] = useState({})

  useEffect(() => {
    fetchBill()
  }, [id])

  const fetchBill = async () => {
    try {
      setLoading(true)
      const response = await billService.getById(id)
      if (response.data?.bill) {
        setBill(response.data.bill)
        setEditData(response.data.bill)
      }
    } catch (error) {
      console.error('Error fetching bill:', error)
      toast.error('Failed to load bill details')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      const corrections = []
      
      // Compare original and edited data to create corrections
      if (editData.shopName !== bill.shopName) {
        corrections.push({
          field: 'shopName',
          originalValue: bill.shopName,
          correctedValue: editData.shopName
        })
      }
      
      if (editData.grandTotal !== bill.grandTotal) {
        corrections.push({
          field: 'grandTotal',
          originalValue: bill.grandTotal,
          correctedValue: editData.grandTotal
        })
      }

      await billService.verify(id, {
        corrections,
        status: 'verified'
      })

      setBill({ ...bill, ...editData, status: 'verified' })
      setEditing(false)
      toast.success('Bill updated successfully')
    } catch (error) {
      console.error('Error updating bill:', error)
      toast.error('Failed to update bill')
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Not detected'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'auto_saved':
      case 'verified':
        return 'text-green-400 bg-green-400/10'
      case 'review_required':
        return 'text-orange-400 bg-orange-400/10'
      case 'processing':
        return 'text-blue-400 bg-blue-400/10'
      case 'rejected':
        return 'text-red-400 bg-red-400/10'
      default:
        return 'text-dark-400 bg-dark-400/10'
    }
  }

  if (loading) {
    return <LoadingSpinner text="Loading bill details..." />
  }

  if (!bill) {
    return (
      <div className="text-center py-12">
        <FileText size={48} className="mx-auto text-dark-400 mb-4" />
        <h2 className="text-xl font-semibold text-white mb-2">Bill not found</h2>
        <p className="text-dark-400 mb-4">The requested bill could not be found.</p>
        <Link
          to="/bills"
          className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          Back to Bills
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link
            to="/bills"
            className="text-dark-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">
              {bill.billNumber || `Bill #${bill._id.slice(-6)}`}
            </h1>
            <p className="text-dark-400">
              Uploaded on {formatDate(bill.createdAt)}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(bill.status)}`}>
            {bill.status?.replace('_', ' ').toUpperCase()}
          </span>
          
          {!editing ? (
            <button
              onClick={() => setEditing(true)}
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
            >
              <Edit size={16} />
              <span>Edit</span>
            </button>
          ) : (
            <div className="flex space-x-2">
              <button
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <Save size={16} />
                <span>Save</span>
              </button>
              <button
                onClick={() => {
                  setEditing(false)
                  setEditData(bill)
                }}
                className="bg-dark-600 hover:bg-dark-500 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <X size={16} />
                <span>Cancel</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bill Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Bill Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-dark-400 text-sm mb-1">Shop Name</label>
                {editing ? (
                  <input
                    type="text"
                    value={editData.shopName || ''}
                    onChange={(e) => setEditData({ ...editData, shopName: e.target.value })}
                    className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                ) : (
                  <p className="text-white">{bill.shopName || 'Not detected'}</p>
                )}
              </div>
              
              <div>
                <label className="block text-dark-400 text-sm mb-1">Bill Number</label>
                <p className="text-white">{bill.billNumber || 'Not detected'}</p>
              </div>
              
              <div>
                <label className="block text-dark-400 text-sm mb-1">Date</label>
                <p className="text-white">{formatDate(bill.date)}</p>
              </div>
              
              <div>
                <label className="block text-dark-400 text-sm mb-1">Grand Total</label>
                {editing ? (
                  <input
                    type="number"
                    step="0.01"
                    value={editData.grandTotal || ''}
                    onChange={(e) => setEditData({ ...editData, grandTotal: parseFloat(e.target.value) })}
                    className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                ) : (
                  <p className="text-white font-semibold">${bill.grandTotal?.toFixed(2) || '0.00'}</p>
                )}
              </div>
            </div>
          </div>

          {/* Items */}
          {bill.items && bill.items.length > 0 && (
            <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Items</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-dark-600">
                    <tr>
                      <th className="text-left py-2 text-dark-300">Item</th>
                      <th className="text-left py-2 text-dark-300">Qty</th>
                      <th className="text-left py-2 text-dark-300">Price</th>
                      <th className="text-left py-2 text-dark-300">Total</th>
                      <th className="text-left py-2 text-dark-300">Confidence</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-600">
                    {bill.items.map((item, index) => (
                      <tr key={index}>
                        <td className="py-2 text-white">{item.name}</td>
                        <td className="py-2 text-white">{item.quantity}</td>
                        <td className="py-2 text-white">${item.price?.toFixed(2)}</td>
                        <td className="py-2 text-white">${item.total?.toFixed(2)}</td>
                        <td className="py-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-12 bg-dark-600 rounded-full h-1.5">
                              <div 
                                className="bg-primary-500 h-1.5 rounded-full"
                                style={{ width: `${(item.confidence || 0) * 100}%` }}
                              />
                            </div>
                            <span className="text-dark-300 text-xs">
                              {((item.confidence || 0) * 100).toFixed(0)}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Processing Info */}
          <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Processing Info</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-dark-400">Confidence Score</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-dark-600 rounded-full h-2">
                    <div 
                      className="bg-primary-500 h-2 rounded-full"
                      style={{ width: `${(bill.confidenceScore || 0) * 100}%` }}
                    />
                  </div>
                  <span className="text-white text-sm">
                    {((bill.confidenceScore || 0) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-dark-400">AI Agents</span>
                <span className="text-white">{bill.agentDecisions?.length || 0} decisions</span>
              </div>
              
              {bill.reviewFlags && bill.reviewFlags.length > 0 && (
                <div>
                  <span className="text-dark-400 block mb-2">Review Flags</span>
                  <div className="space-y-1">
                    {bill.reviewFlags.map((flag, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <AlertTriangle size={14} className="text-orange-400" />
                        <span className="text-orange-400 text-sm">{flag.replace('_', ' ')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Image Preview */}
          {bill.imagePath && (
            <div className="bg-dark-800 border border-dark-600 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Original Image</h3>
              <img
                src={`/uploads/${bill.imagePath.split('/').pop()}`}
                alt="Bill"
                className="w-full rounded-lg border border-dark-600"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default BillDetail