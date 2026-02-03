import React, { useState, useCallback } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Upload, FileText, Brain, CheckCircle, AlertCircle } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import { billService } from '../services/api'
import TabbedInterface from '../components/navigation/TabbedInterface'

const EnhancedUploadBill = () => {
  const { openDrawer } = useOutletContext()
  const [uploadStatus, setUploadStatus] = useState('idle')
  const [processingSteps, setProcessingSteps] = useState([])
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [processedBills, setProcessedBills] = useState([])

  const onDrop = useCallback(async (acceptedFiles) => {
    setUploadStatus('uploading')
    setUploadedFiles(acceptedFiles)
    setProcessingSteps([])
    setProcessedBills([])
    
    for (const file of acceptedFiles) {
      try {
        const formData = new FormData()
        formData.append('bill', file)
        
        // Add processing step
        setProcessingSteps(prev => [...prev, { 
          name: `Processing ${file.name}`, 
          status: 'Starting OCR processing...' 
        }])
        
        console.log('Uploading file:', file.name)
        const response = await billService.upload(formData)
        console.log('Upload response:', response.data)
        
        if (response.data && response.data.success) {
          const billData = response.data.data
          
          setProcessedBills(prev => [...prev, {
            id: billData.id,
            shopName: billData.shopName,
            billNumber: billData.billNumber,
            total: billData.total,
            confidence: billData.confidence,
            status: billData.status,
            items: billData.items || []
          }])
          
          setProcessingSteps(prev => prev.map(step => 
            step.name.includes(file.name) 
              ? { ...step, status: `✅ Completed - ${billData.confidence}% confidence` }
              : step
          ))
        } else {
          throw new Error(response.data?.message || 'Invalid response format')
        }
      } catch (error) {
        console.error('Upload error:', error)
        const errorMessage = error.response?.data?.message || error.message || 'Unknown error'
        
        setProcessingSteps(prev => prev.map(step => 
          step.name.includes(file.name) 
            ? { ...step, status: `❌ Failed: ${errorMessage}` }
            : step
        ))
      }
    }
    
    setUploadStatus('completed')
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif']
    },
    multiple: true
  })

  const handleQuickReview = (bill) => {
    openDrawer({
      title: 'Quick Review',
      content: (
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-medium text-blue-900">Bill Details</h3>
            <p className="text-sm text-blue-700 mt-1">Total: ${bill.total}</p>
            <p className="text-sm text-blue-700">Items: {bill.items}</p>
          </div>
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <h3 className="font-medium text-green-900">AI Confidence: 94.2%</h3>
            <p className="text-sm text-green-700 mt-1">High confidence - ready for auto-save</p>
          </div>
        </div>
      ),
      actions: (
        <>
          <button className="px-4 py-2 text-gray-600 hover:text-gray-800">Edit</button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Approve</button>
        </>
      )
    })
  }

  const tabs = [
    {
      label: 'Upload',
      icon: Upload,
      content: (
        <div className="space-y-6">
          <div 
            {...getRootProps()} 
            className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors cursor-pointer ${
              isDragActive 
                ? 'border-blue-500 bg-blue-50/10' 
                : 'border-slate-600 hover:border-slate-500'
            }`}
          >
            <input {...getInputProps()} />
            <Upload size={48} className="mx-auto text-slate-400 mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">
              {isDragActive ? 'Drop files here' : 'Upload Bill Images'}
            </h3>
            <p className="text-slate-400 mb-4">
              {isDragActive 
                ? 'Release to upload' 
                : 'Drag and drop your handwritten bills here or click to browse'
              }
            </p>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Choose Files
            </button>
          </div>
          
          {uploadedFiles.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-white font-medium">Uploaded Files:</h4>
              {uploadedFiles.map((file, index) => (
                <div key={index} className="flex items-center space-x-2 p-2 bg-slate-700 rounded">
                  <FileText size={16} className="text-blue-400" />
                  <span className="text-white text-sm">{file.name}</span>
                  <span className="text-slate-400 text-xs">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )
    },
    {
      label: 'Processing',
      icon: Brain,
      content: (
        <div className="space-y-4">
          {processingSteps.length === 0 && (
            <div className="text-center py-8">
              <p className="text-slate-400">No files being processed. Upload some images to see the processing pipeline.</p>
            </div>
          )}
          
          {processingSteps.map((step, index) => {
            const isCompleted = step.status.includes('✅')
            const isFailed = step.status.includes('❌')
            const isProcessing = !isCompleted && !isFailed
            
            return (
              <div key={index} className="flex items-center space-x-4 p-4 bg-slate-700 rounded-lg">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  isCompleted ? 'bg-green-600' : 
                  isFailed ? 'bg-red-600' : 
                  'bg-blue-600 animate-pulse'
                }`}>
                  {isCompleted ? (
                    <CheckCircle size={16} className="text-white" />
                  ) : isFailed ? (
                    <AlertCircle size={16} className="text-white" />
                  ) : (
                    <Brain size={16} className="text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-medium">{step.name}</h4>
                  <p className={`text-sm ${
                    isCompleted ? 'text-green-400' :
                    isFailed ? 'text-red-400' :
                    'text-blue-400'
                  }`}>{step.status}</p>
                </div>
              </div>
            )
          })}
        </div>
      )
    },
    {
      label: 'Results',
      icon: FileText,
      content: (
        <div className="space-y-4">
          <div className="p-6 bg-slate-700 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-medium">Processed Bills</h3>
              <button 
                onClick={() => handleQuickReview({ total: 45.67, items: 5 })}
                className="text-blue-400 hover:text-blue-300 text-sm"
              >
                Quick Review
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {processedBills.map((bill, index) => (
                <div key={bill.id || index} className="p-4 bg-slate-600 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle size={16} className="text-green-400" />
                    <span className="text-white text-sm">{bill.billNumber}</span>
                  </div>
                  <p className="text-slate-300 text-sm">Store: {bill.shopName}</p>
                  <p className="text-slate-300 text-sm">Total: ${bill.total}</p>
                  <p className="text-slate-300 text-sm">Confidence: {bill.confidence}%</p>
                  <p className="text-slate-300 text-sm">Items: {bill.items?.length || 0}</p>
                </div>
              ))}
              
              {processedBills.length === 0 && (
                <div className="col-span-2 text-center py-8">
                  <p className="text-slate-400">No bills processed yet. Upload some images to get started.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Upload Bills</h1>
        <p className="text-slate-400">Process handwritten bills with AI-powered OCR and validation</p>
      </div>

      <TabbedInterface tabs={tabs} />
    </div>
  )
}

export default EnhancedUploadBill