import React, { useState, useEffect } from 'react'
import { Search, Filter, Clock, TrendingUp, X, Save, Star } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const SearchPanel = ({ workspace, onResults, onClose }) => {
  const [query, setQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [suggestions, setSuggestions] = useState({})
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [savedSearches, setSavedSearches] = useState([])
  const [filters, setFilters] = useState({
    dateFrom: '',
    dateTo: '',
    amountMin: '',
    amountMax: '',
    merchant: '',
    category: '',
    status: ''
  })

  useEffect(() => {
    if (query.length > 2) {
      fetchSuggestions()
    } else {
      setSuggestions({})
    }
  }, [query])

  useEffect(() => {
    fetchSavedSearches()
  }, [workspace])

  const fetchSuggestions = async () => {
    try {
      const response = await fetch(`/api/search/suggestions?workspace=${workspace}&query=${encodeURIComponent(query)}`)
      const data = await response.json()
      if (data.success) {
        setSuggestions(data.suggestions)
      }
    } catch (error) {
      console.error('Error fetching suggestions:', error)
    }
  }

  const fetchSavedSearches = async () => {
    try {
      const response = await fetch(`/api/search/saved?workspace=${workspace}`)
      const data = await response.json()
      if (data.success) {
        setSavedSearches(data.savedSearches)
      }
    } catch (error) {
      console.error('Error fetching saved searches:', error)
    }
  }

  const handleSearch = async (searchQuery = query, searchFilters = filters) => {
    if (!searchQuery.trim() && !Object.values(searchFilters).some(v => v)) return

    setIsSearching(true)
    try {
      const response = await fetch('/api/search/natural', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: searchQuery,
          workspace,
          filters: searchFilters
        })
      })

      const data = await response.json()
      if (data.success) {
        onResults(data)
      }
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setIsSearching(false)
    }
  }

  const handleAdvancedSearch = async () => {
    setIsSearching(true)
    try {
      const response = await fetch('/api/search/advanced', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workspace,
          filters,
          sort: { createdAt: -1 },
          limit: 50
        })
      })

      const data = await response.json()
      if (data.success) {
        onResults({
          ...data,
          query: 'Advanced Search',
          parsedQuery: { filters, intent: 'advanced' }
        })
      }
    } catch (error) {
      console.error('Advanced search error:', error)
    } finally {
      setIsSearching(false)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.type === 'amount' || suggestion.type === 'date') {
      setFilters(prev => ({ ...prev, ...suggestion.filter }))
      setShowAdvanced(true)
    } else {
      setQuery(suggestion.value)
      handleSearch(suggestion.value)
    }
  }

  const handleSavedSearchClick = (savedSearch) => {
    setQuery(savedSearch.query)
    setFilters(savedSearch.filters || {})
    handleSearch(savedSearch.query, savedSearch.filters || {})
  }

  const saveCurrentSearch = async () => {
    if (!query.trim()) return

    try {
      const response = await fetch('/api/search/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `Search: ${query.substring(0, 30)}${query.length > 30 ? '...' : ''}`,
          query,
          filters,
          workspace
        })
      })

      const data = await response.json()
      if (data.success) {
        fetchSavedSearches()
      }
    } catch (error) {
      console.error('Error saving search:', error)
    }
  }

  const clearFilters = () => {
    setFilters({
      dateFrom: '',
      dateTo: '',
      amountMin: '',
      amountMax: '',
      merchant: '',
      category: '',
      status: ''
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-dark-800 border border-dark-600 rounded-lg shadow-xl p-6 mb-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Search className="text-primary-400" size={20} />
          <h3 className="text-lg font-semibold text-white">Smart Search</h3>
        </div>
        <button
          onClick={onClose}
          className="text-dark-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Main Search */}
      <div className="relative mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="Search bills naturally... e.g., 'bills over $50 from last week'"
          className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-3 text-white placeholder-dark-400 focus:outline-none focus:border-primary-500"
        />
        <button
          onClick={() => handleSearch()}
          disabled={isSearching}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white px-4 py-1.5 rounded-md transition-colors"
        >
          {isSearching ? 'Searching...' : 'Search'}
        </button>
      </div>

      {/* Suggestions */}
      <AnimatePresence>
        {suggestions && Object.keys(suggestions).some(key => suggestions[key]?.length > 0) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 p-3 bg-dark-700 rounded-lg border border-dark-600"
          >
            <div className="text-sm text-dark-300 mb-2">Suggestions:</div>
            <div className="flex flex-wrap gap-2">
              {suggestions.merchants?.slice(0, 3).map((suggestion, index) => (
                <button
                  key={`merchant-${index}`}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-sm hover:bg-blue-600/30 transition-colors"
                >
                  {suggestion.value} ({suggestion.count})
                </button>
              ))}
              {suggestions.categories?.slice(0, 3).map((suggestion, index) => (
                <button
                  key={`category-${index}`}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="px-3 py-1 bg-green-600/20 text-green-400 rounded-full text-sm hover:bg-green-600/30 transition-colors"
                >
                  {suggestion.value} ({suggestion.count})
                </button>
              ))}
              {suggestions.amounts?.slice(0, 2).map((suggestion, index) => (
                <button
                  key={`amount-${index}`}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="px-3 py-1 bg-yellow-600/20 text-yellow-400 rounded-full text-sm hover:bg-yellow-600/30 transition-colors"
                >
                  {suggestion.value}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action Buttons */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center space-x-2 px-3 py-2 bg-dark-700 hover:bg-dark-600 text-dark-300 hover:text-white rounded-lg transition-colors"
          >
            <Filter size={16} />
            <span>Advanced</span>
          </button>
          {query && (
            <button
              onClick={saveCurrentSearch}
              className="flex items-center space-x-2 px-3 py-2 bg-dark-700 hover:bg-dark-600 text-dark-300 hover:text-white rounded-lg transition-colors"
            >
              <Save size={16} />
              <span>Save</span>
            </button>
          )}
        </div>
        
        {savedSearches.length > 0 && (
          <div className="flex items-center space-x-2">
            <Clock size={16} className="text-dark-400" />
            <select
              onChange={(e) => {
                const savedSearch = savedSearches.find(s => s.id === e.target.value)
                if (savedSearch) handleSavedSearchClick(savedSearch)
              }}
              className="bg-dark-700 border border-dark-600 rounded px-2 py-1 text-sm text-white"
            >
              <option value="">Saved Searches</option>
              {savedSearches.map(search => (
                <option key={search.id} value={search.id}>
                  {search.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Advanced Filters */}
      <AnimatePresence>
        {showAdvanced && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-dark-600 pt-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm text-dark-300 mb-1">Date From</label>
                <input
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) => setFilters(prev => ({ ...prev, dateFrom: e.target.value }))}
                  className="w-full bg-dark-700 border border-dark-600 rounded px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-dark-300 mb-1">Date To</label>
                <input
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) => setFilters(prev => ({ ...prev, dateTo: e.target.value }))}
                  className="w-full bg-dark-700 border border-dark-600 rounded px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-dark-300 mb-1">Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full bg-dark-700 border border-dark-600 rounded px-3 py-2 text-white"
                >
                  <option value="">All Statuses</option>
                  <option value="processed">Processed</option>
                  <option value="review_required">Review Required</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-dark-300 mb-1">Min Amount</label>
                <input
                  type="number"
                  value={filters.amountMin}
                  onChange={(e) => setFilters(prev => ({ ...prev, amountMin: e.target.value }))}
                  placeholder="0.00"
                  className="w-full bg-dark-700 border border-dark-600 rounded px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-dark-300 mb-1">Max Amount</label>
                <input
                  type="number"
                  value={filters.amountMax}
                  onChange={(e) => setFilters(prev => ({ ...prev, amountMax: e.target.value }))}
                  placeholder="1000.00"
                  className="w-full bg-dark-700 border border-dark-600 rounded px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-dark-300 mb-1">Merchant</label>
                <input
                  type="text"
                  value={filters.merchant}
                  onChange={(e) => setFilters(prev => ({ ...prev, merchant: e.target.value }))}
                  placeholder="Store name"
                  className="w-full bg-dark-700 border border-dark-600 rounded px-3 py-2 text-white"
                />
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <button
                onClick={clearFilters}
                className="px-4 py-2 text-dark-400 hover:text-white transition-colors"
              >
                Clear Filters
              </button>
              <button
                onClick={handleAdvancedSearch}
                disabled={isSearching}
                className="px-6 py-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white rounded-lg transition-colors"
              >
                {isSearching ? 'Searching...' : 'Apply Filters'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default SearchPanel