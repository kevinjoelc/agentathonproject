import React, { useState } from 'react'
import { 
  User, 
  Bell, 
  Shield, 
  Database,
  Brain,
  Save,
  Building2,
  Mail,
  Phone
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const Settings = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [settings, setSettings] = useState({
    profile: {
      name: user?.name || '',
      email: user?.email || '',
      businessName: user?.businessName || '',
      phone: ''
    },
    notifications: {
      emailNotifications: true,
      pushNotifications: false,
      weeklyReports: true,
      errorAlerts: true
    },
    ai: {
      confidenceThreshold: 0.8,
      autoSaveThreshold: 0.85,
      learningEnabled: true,
      anomalyDetection: true
    }
  })

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'ai', name: 'AI Settings', icon: Brain },
    { id: 'security', name: 'Security', icon: Shield }
  ]

  const handleSave = async () => {
    try {
      // Here you would typically make an API call to save settings
      toast.success('Settings saved successfully!')
    } catch (error) {
      toast.error('Failed to save settings')
    }
  }

  const renderProfileSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Profile Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-dark-400 text-sm mb-2">Full Name</label>
            <input
              type="text"
              value={settings.profile.name}
              onChange={(e) => setSettings({
                ...settings,
                profile: { ...settings.profile, name: e.target.value }
              })}
              className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          
          <div>
            <label className="block text-dark-400 text-sm mb-2">Email</label>
            <input
              type="email"
              value={settings.profile.email}
              onChange={(e) => setSettings({
                ...settings,
                profile: { ...settings.profile, email: e.target.value }
              })}
              className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          
          <div>
            <label className="block text-dark-400 text-sm mb-2">Business Name</label>
            <input
              type="text"
              value={settings.profile.businessName}
              onChange={(e) => setSettings({
                ...settings,
                profile: { ...settings.profile, businessName: e.target.value }
              })}
              className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          
          <div>
            <label className="block text-dark-400 text-sm mb-2">Phone</label>
            <input
              type="tel"
              value={settings.profile.phone}
              onChange={(e) => setSettings({
                ...settings,
                profile: { ...settings.profile, phone: e.target.value }
              })}
              className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      </div>
    </div>
  )

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Notification Preferences</h3>
        <div className="space-y-4">
          {Object.entries(settings.notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-primary-400" />
                <div>
                  <p className="text-white font-medium">
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </p>
                  <p className="text-dark-400 text-sm">
                    {key === 'emailNotifications' && 'Receive email notifications for important updates'}
                    {key === 'pushNotifications' && 'Get push notifications on your device'}
                    {key === 'weeklyReports' && 'Weekly summary reports via email'}
                    {key === 'errorAlerts' && 'Immediate alerts for processing errors'}
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={value}
                  onChange={(e) => setSettings({
                    ...settings,
                    notifications: { ...settings.notifications, [key]: e.target.checked }
                  })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-dark-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderAISettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">AI Configuration</h3>
        <div className="space-y-6">
          <div>
            <label className="block text-dark-400 text-sm mb-2">
              Confidence Threshold ({(settings.ai.confidenceThreshold * 100).toFixed(0)}%)
            </label>
            <input
              type="range"
              min="0.5"
              max="0.95"
              step="0.05"
              value={settings.ai.confidenceThreshold}
              onChange={(e) => setSettings({
                ...settings,
                ai: { ...settings.ai, confidenceThreshold: parseFloat(e.target.value) }
              })}
              className="w-full h-2 bg-dark-600 rounded-lg appearance-none cursor-pointer slider"
            />
            <p className="text-dark-400 text-sm mt-1">
              Minimum confidence required for AI decisions
            </p>
          </div>
          
          <div>
            <label className="block text-dark-400 text-sm mb-2">
              Auto-Save Threshold ({(settings.ai.autoSaveThreshold * 100).toFixed(0)}%)
            </label>
            <input
              type="range"
              min="0.7"
              max="0.98"
              step="0.05"
              value={settings.ai.autoSaveThreshold}
              onChange={(e) => setSettings({
                ...settings,
                ai: { ...settings.ai, autoSaveThreshold: parseFloat(e.target.value) }
              })}
              className="w-full h-2 bg-dark-600 rounded-lg appearance-none cursor-pointer slider"
            />
            <p className="text-dark-400 text-sm mt-1">
              Confidence required for automatic bill saving
            </p>
          </div>
          
          <div className="space-y-4">
            {['learningEnabled', 'anomalyDetection'].map((key) => (
              <div key={key} className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Brain size={16} className="text-primary-400" />
                  <div>
                    <p className="text-white font-medium">
                      {key === 'learningEnabled' ? 'Learning Mode' : 'Anomaly Detection'}
                    </p>
                    <p className="text-dark-400 text-sm">
                      {key === 'learningEnabled' 
                        ? 'Allow AI to learn from corrections'
                        : 'Detect unusual patterns in bills'
                      }
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.ai[key]}
                    onChange={(e) => setSettings({
                      ...settings,
                      ai: { ...settings.ai, [key]: e.target.checked }
                    })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-dark-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Security Settings</h3>
        <div className="space-y-4">
          <div className="p-4 bg-dark-700 rounded-lg">
            <h4 className="text-white font-medium mb-2">Password</h4>
            <p className="text-dark-400 text-sm mb-3">
              Change your account password
            </p>
            <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors">
              Change Password
            </button>
          </div>
          
          <div className="p-4 bg-dark-700 rounded-lg">
            <h4 className="text-white font-medium mb-2">Two-Factor Authentication</h4>
            <p className="text-dark-400 text-sm mb-3">
              Add an extra layer of security to your account
            </p>
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors">
              Enable 2FA
            </button>
          </div>
          
          <div className="p-4 bg-dark-700 rounded-lg">
            <h4 className="text-white font-medium mb-2">Data Export</h4>
            <p className="text-dark-400 text-sm mb-3">
              Download all your data
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
              Export Data
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-dark-400 mt-1">Manage your account and application preferences</p>
      </div>

      <div className="bg-dark-800 border border-dark-600 rounded-lg overflow-hidden">
        {/* Tabs */}
        <div className="border-b border-dark-600">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-400'
                      : 'border-transparent text-dark-400 hover:text-dark-300'
                  }`}
                >
                  <Icon size={16} />
                  <span>{tab.name}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'profile' && renderProfileSettings()}
          {activeTab === 'notifications' && renderNotificationSettings()}
          {activeTab === 'ai' && renderAISettings()}
          {activeTab === 'security' && renderSecuritySettings()}
        </div>

        {/* Save Button */}
        <div className="border-t border-dark-600 px-6 py-4 bg-dark-700">
          <button
            onClick={handleSave}
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition-colors flex items-center space-x-2"
          >
            <Save size={16} />
            <span>Save Changes</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings