import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  FileText, 
  Search, 
  Filter, 
  Eye, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  XCircle
} from 'lucide-react'
import { billService } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'

const Bills = () => {
  const [bills, setBills] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [pagination, setPagination] = useState({
    current: 1,
    pages: 1,
    total: 0
  })

  useEffect(() => {
    fetchBills()
  }, [searchTerm, statusFilter, pagination.current])

  const fetchBills = async () => {
    try {
      setLoading(true)
      const params = {
        page: pagination.current,
        limit: 10,
        search: searchTerm,
        status: statusFilter
      }
      
      const response = await billService.getAll(params)
      
      if (response.data) {
        setBills(response.data.bills || [])
        setPagination(response.data.pagination || pagination)
      }
    } catch (error) {
      console.error('Error fetching bills:', error)
      setBills([])
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'auto_saved':
      case 'verified':
        return <CheckCircle size={16} className="text-green-400" />
      case 'review_required':
        return <AlertTriangle size={16} className="text-orange-400" />
      case 'processing':
        return <Clock size={16} className="text-blue-400" />
      case 'rejected':
        return <XCircle size={16} className="text-red-400" />
      default:
        return <FileText size={16} className="text-dark-400" />
    }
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (loading && bills.length === 0) {
    return <LoadingSpinner text="Loading bills..." />
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Bills</h1>
          <p className="text-dark-400 mt-1">Manage your processed bills</p>
        </div>
        <Link
          to="/upload"
          className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
        >
          <FileText size={16} />
          <span>Upload Bill</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-dark-800 border border-dark-600 rounded-lg p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-400" />
              <input
                type="text"
                placeholder="Search bills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter size={16} className="text-dark-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Status</option>
              <option value="processing">Processing</option>
              <option value="review_required">Review Required</option>
              <option value="auto_saved">Auto Saved</option>
              <option value="verified">Verified</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bills List */}
      <div className="bg-dark-800 border border-dark-600 rounded-lg overflow-hidden">
        {bills.length === 0 ? (
          <div className="p-12 text-center">
            <FileText size={48} className="mx-auto text-dark-400 mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">No bills found</h3>
            <p className="text-dark-400 mb-4">
              {searchTerm || statusFilter !== 'all' 
                ? 'Try adjusting your search or filters'
                : 'Upload your first bill to get started'
              }
            </p>
            <Link
              to="/upload"
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors inline-flex items-center space-x-2"
            >
              <FileText size={16} />
              <span>Upload Bill</span>
            </Link>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-dark-700 border-b border-dark-600">
                  <tr>
                    <th className="text-left py-3 px-4 text-dark-300 font-medium">Bill</th>
                    <th className="text-left py-3 px-4 text-dark-300 font-medium">Shop</th>
                    <th className="text-left py-3 px-4 text-dark-300 font-medium">Date</th>
                    <th className="text-left py-3 px-4 text-dark-300 font-medium">Amount</th>
                    <th className="text-left py-3 px-4 text-dark-300 font-medium">Status</th>
                    <th className="text-left py-3 px-4 text-dark-300 font-medium">Confidence</th>
                    <th className="text-left py-3 px-4 text-dark-300 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-600">
                  {bills.map((bill) => (
                    <tr key={bill._id} className="hover:bg-dark-700/50">
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-3">
                          <FileText size={16} className="text-primary-400" />
                          <div>
                            <p className="text-white font-medium">
                              {bill.billNumber || `Bill #${bill._id.slice(-6)}`}
                            </p>
                            <p className="text-dark-400 text-sm">
                              {formatDate(bill.createdAt)}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-white">{bill.shopName || 'Unknown'}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-white">
                          {bill.date ? formatDate(bill.date) : 'Not detected'}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-white font-medium">
                          ${bill.grandTotal?.toFixed(2) || '0.00'}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(bill.status)}
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(bill.status)}`}>
                            {bill.status?.replace('_', ' ').toUpperCase()}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-dark-600 rounded-full h-2">
                            <div 
                              className="bg-primary-500 h-2 rounded-full"
                              style={{ width: `${(bill.confidenceScore || 0) * 100}%` }}
                            />
                          </div>
                          <span className="text-dark-300 text-sm">
                            {((bill.confidenceScore || 0) * 100).toFixed(0)}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Link
                          to={`/bills/${bill._id}`}
                          className="text-primary-400 hover:text-primary-300 flex items-center space-x-1"
                        >
                          <Eye size={16} />
                          <span>View</span>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="border-t border-dark-600 px-4 py-3 flex items-center justify-between">
                <div className="text-dark-400 text-sm">
                  Showing {bills.length} of {pagination.total} bills
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setPagination(prev => ({ ...prev, current: prev.current - 1 }))}
                    disabled={pagination.current === 1}
                    className="px-3 py-1 bg-dark-700 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-dark-600"
                  >
                    Previous
                  </button>
                  <span className="px-3 py-1 text-white">
                    {pagination.current} of {pagination.pages}
                  </span>
                  <button
                    onClick={() => setPagination(prev => ({ ...prev, current: prev.current + 1 }))}
                    disabled={pagination.current === pagination.pages}
                    className="px-3 py-1 bg-dark-700 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-dark-600"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Bills