import React, { useState, useEffect } from 'react';
import { Bell, Volume2, Mail, MessageSquare, Smartphone, Clock, TrendingUp, AlertTriangle, CheckCircle, X, Settings, Zap, Brain, Calendar, Filter, Download, Share2, Mic, MicOff, Plus } from 'lucide-react';
import { layoffService } from '../services/layoffService';

const AdvancedAlerts = ({ companyData }) => {
  const [activeTab, setActiveTab] = useState('smart-notifications');
  const [alerts, setAlerts] = useState([]);
  const [smartNotifications, setSmartNotifications] = useState({
    enabled: true,
    contextAware: true,
    adaptiveLearning: true,
    priorityFiltering: true,
    quietHours: { enabled: false, start: '22:00', end: '08:00' },
    frequency: 'immediate'
  });
  const [voiceAlerts, setVoiceAlerts] = useState({
    enabled: false,
    alexaEnabled: false,
    googleAssistantEnabled: false,
    voiceType: 'female',
    speed: 'normal',
    criticalOnly: true
  });
  const [smsAlerts, setSmsAlerts] = useState({
    enabled: true,
    phoneNumber: '+1234567890',
    criticalOnly: true,
    rateLimit: 5,
    internationalEnabled: false
  });
  const [emailDigests, setEmailDigests] = useState({
    enabled: true,
    frequency: 'daily',
    time: '09:00',
    timezone: 'UTC',
    includeCharts: true,
    includeRecommendations: true,
    customRecipients: []
  });

  // Mock alerts data
  const generateAlerts = () => {
    return [
      {
        id: 1,
        type: 'critical',
        title: 'Critical Risk Alert',
        message: 'TechCorp Inc. risk score increased by 25% in 24 hours',
        company: 'TechCorp Inc.',
        timestamp: '2024-03-26 10:30 AM',
        priority: 'high',
        context: 'sudden_spike',
        confidence: 92,
        channels: ['sms', 'email', 'voice'],
        acknowledged: false,
        actions: ['view_details', 'add_watchlist', 'set_alert']
      },
      {
        id: 2,
        type: 'warning',
        title: 'Risk Threshold Breach',
        message: 'Microsoft Corp. exceeded your custom risk threshold of 60',
        company: 'Microsoft Corp.',
        timestamp: '2024-03-26 09:45 AM',
        priority: 'medium',
        context: 'threshold_breach',
        confidence: 78,
        channels: ['email', 'push'],
        acknowledged: true,
        actions: ['adjust_threshold', 'view_analysis']
      },
      {
        id: 3,
        type: 'insight',
        title: 'AI-Generated Insight',
        message: 'Pattern detected: 3 tech companies showing similar risk trajectories',
        company: 'Multiple',
        timestamp: '2024-03-26 08:20 AM',
        priority: 'low',
        context: 'pattern_recognition',
        confidence: 85,
        channels: ['email'],
        acknowledged: false,
        actions: ['view_pattern', 'compare_companies']
      },
      {
        id: 4,
        type: 'prediction',
        title: 'Early Warning Prediction',
        message: 'Apple Inc. shows 70% probability of layoff risk increase in 30 days',
        company: 'Apple Inc.',
        timestamp: '2024-03-25 04:15 PM',
        priority: 'medium',
        context: 'predictive_alert',
        confidence: 70,
        channels: ['email', 'push'],
        acknowledged: false,
        actions: ['view_prediction', 'set_monitoring']
      },
      {
        id: 5,
        type: 'market',
        title: 'Market-Wide Alert',
        message: 'Technology sector showing increased volatility across 15 companies',
        company: 'Technology Sector',
        timestamp: '2024-03-25 02:30 PM',
        priority: 'high',
        context: 'sector_wide',
        confidence: 88,
        channels: ['email', 'sms'],
        acknowledged: true,
        actions: ['view_sector', 'analyze_impact']
      }
    ];
  };

  useEffect(() => {
    setAlerts(generateAlerts());
  }, []);

  const acknowledgeAlert = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, acknowledged: true } : alert
    ));
  };

  const dismissAlert = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'critical': return <AlertTriangle className="w-5 h-5 text-danger-600" />;
      case 'warning': return <Bell className="w-5 h-5 text-warning-600" />;
      case 'insight': return <Brain className="w-5 h-5 text-primary-600" />;
      case 'prediction': return <TrendingUp className="w-5 h-5 text-accent-600" />;
      case 'market': return <Zap className="w-5 h-5 text-secondary-600" />;
      default: return <Bell className="w-5 h-5 text-secondary-600" />;
    }
  };

  const getAlertColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-danger-200 bg-danger-50';
      case 'medium': return 'border-warning-200 bg-warning-50';
      case 'low': return 'border-success-200 bg-success-50';
      default: return 'border-secondary-200 bg-secondary-50';
    }
  };

  const testVoiceAlert = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(
        'This is a test voice alert from Layoff Risk Intelligence Platform. TechCorp Inc. risk score has increased by 25%.'
      );
      utterance.rate = voiceAlerts.speed === 'slow' ? 0.8 : voiceAlerts.speed === 'fast' ? 1.2 : 1;
      utterance.pitch = voiceAlerts.voiceType === 'female' ? 1.2 : 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  const sendTestSMS = () => {
    // Mock SMS sending
    console.log('Test SMS sent to:', smsAlerts.phoneNumber);
  };

  const sendTestEmail = () => {
    // Mock email sending
    console.log('Test email digest sent');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary-600" />
          Advanced Alerts System
        </h3>
        <div className="text-sm text-secondary-600">
          Multi-channel intelligent alerting
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-secondary-100 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('smart-notifications')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'smart-notifications' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Brain className="w-4 h-4 inline mr-2" />
          Smart Notifications
        </button>
        <button
          onClick={() => setActiveTab('voice-alerts')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'voice-alerts' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Volume2 className="w-4 h-4 inline mr-2" />
          Voice Alerts
        </button>
        <button
          onClick={() => setActiveTab('sms-alerts')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'sms-alerts' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Smartphone className="w-4 h-4 inline mr-2" />
          SMS Alerts
        </button>
        <button
          onClick={() => setActiveTab('email-digests')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'email-digests' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Mail className="w-4 h-4 inline mr-2" />
          Email Digests
        </button>
      </div>

      {/* Active Alerts Summary */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Active Alerts</h4>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="kpi-card">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-danger-600" />
              <div className="kpi-label">Critical</div>
            </div>
            <div className="kpi-value text-2xl text-danger-600">
              {alerts.filter(a => a.priority === 'high' && !a.acknowledged).length}
            </div>
          </div>
          <div className="kpi-card">
            <div className="flex items-center gap-2 mb-2">
              <Bell className="w-4 h-4 text-warning-600" />
              <div className="kpi-label">Warnings</div>
            </div>
            <div className="kpi-value text-2xl text-warning-600">
              {alerts.filter(a => a.priority === 'medium' && !a.acknowledged).length}
            </div>
          </div>
          <div className="kpi-card">
            <div className="flex items-center gap-2 mb-2">
              <Brain className="w-4 h-4 text-primary-600" />
              <div className="kpi-label">AI Insights</div>
            </div>
            <div className="kpi-value text-2xl text-primary-600">
              {alerts.filter(a => a.type === 'insight' && !a.acknowledged).length}
            </div>
          </div>
          <div className="kpi-card">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-4 h-4 text-success-600" />
              <div className="kpi-label">Acknowledged</div>
            </div>
            <div className="kpi-value text-2xl text-success-600">
              {alerts.filter(a => a.acknowledged).length}
            </div>
          </div>
        </div>
      </div>

      {/* Smart Notifications */}
      {activeTab === 'smart-notifications' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Brain className="w-4 h-4" />
              Context-Aware Smart Notifications
            </h4>
            
            <div className="space-y-6">
              {/* Smart Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-medium text-secondary-900 mb-3">Intelligent Features</h5>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={smartNotifications.enabled}
                          onChange={(e) => setSmartNotifications({...smartNotifications, enabled: e.target.checked})}
                          className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                        />
                        <div>
                          <div className="font-medium text-secondary-900">Enable Smart Notifications</div>
                          <div className="text-sm text-secondary-600">AI-powered alert filtering and prioritization</div>
                        </div>
                      </div>
                    </label>
                    
                    <label className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={smartNotifications.contextAware}
                          onChange={(e) => setSmartNotifications({...smartNotifications, contextAware: e.target.checked})}
                          className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                        />
                        <div>
                          <div className="font-medium text-secondary-900">Context-Aware Filtering</div>
                          <div className="text-sm text-secondary-600">Consider time, location, and user activity</div>
                        </div>
                      </div>
                    </label>
                    
                    <label className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={smartNotifications.adaptiveLearning}
                          onChange={(e) => setSmartNotifications({...smartNotifications, adaptiveLearning: e.target.checked})}
                          className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                        />
                        <div>
                          <div className="font-medium text-secondary-900">Adaptive Learning</div>
                          <div className="text-sm text-secondary-600">Learn from your alert interactions</div>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>

                <div>
                  <h5 className="font-medium text-secondary-900 mb-3">Notification Settings</h5>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">Frequency</label>
                      <select
                        value={smartNotifications.frequency}
                        onChange={(e) => setSmartNotifications({...smartNotifications, frequency: e.target.value})}
                        className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      >
                        <option value="immediate">Immediate</option>
                        <option value="hourly">Hourly Digest</option>
                        <option value="daily">Daily Summary</option>
                        <option value="weekly">Weekly Report</option>
                      </select>
                    </div>

                    <div>
                      <label className="flex items-center gap-3 p-4 bg-secondary-50 rounded-lg">
                        <input
                          type="checkbox"
                          checked={smartNotifications.quietHours.enabled}
                          onChange={(e) => setSmartNotifications({
                            ...smartNotifications, 
                            quietHours: {...smartNotifications.quietHours, enabled: e.target.checked}
                          })}
                          className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                        />
                        <div className="flex-1">
                          <div className="font-medium text-secondary-900">Quiet Hours</div>
                          <div className="text-sm text-secondary-600">
                            {smartNotifications.quietHours.start} - {smartNotifications.quietHours.end}
                          </div>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Alerts */}
              <div>
                <h5 className="font-medium text-secondary-900 mb-3">Recent Smart Alerts</h5>
                <div className="space-y-3">
                  {alerts.slice(0, 3).map((alert) => (
                    <div key={alert.id} className={`p-4 rounded-lg border ${getAlertColor(alert.priority)}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            {getAlertIcon(alert.type)}
                            <h6 className="font-semibold text-secondary-900">{alert.title}</h6>
                            <span className="text-xs text-secondary-600">{alert.timestamp}</span>
                          </div>
                          <p className="text-sm text-secondary-600 mb-2">{alert.message}</p>
                          <div className="flex items-center gap-3 text-xs text-secondary-500">
                            <span>Confidence: {alert.confidence}%</span>
                            <span>•</span>
                            <span>Context: {alert.context}</span>
                            <span>•</span>
                            <span>Channels: {alert.channels.join(', ')}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {!alert.acknowledged && (
                            <button
                              onClick={() => acknowledgeAlert(alert.id)}
                              className="p-2 hover:bg-secondary-200 rounded-lg transition-colors"
                            >
                              <CheckCircle className="w-4 h-4 text-success-600" />
                            </button>
                          )}
                          <button
                            onClick={() => dismissAlert(alert.id)}
                            className="p-2 hover:bg-secondary-200 rounded-lg transition-colors"
                          >
                            <X className="w-4 h-4 text-secondary-600" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Voice Alerts */}
      {activeTab === 'voice-alerts' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Volume2 className="w-4 h-4" />
              Voice Assistant Integration
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-medium text-secondary-900 mb-3">Voice Settings</h5>
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={voiceAlerts.enabled}
                        onChange={(e) => setVoiceAlerts({...voiceAlerts, enabled: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                      />
                      <div>
                        <div className="font-medium text-secondary-900">Enable Voice Alerts</div>
                        <div className="text-sm text-secondary-600">Text-to-speech notifications</div>
                      </div>
                    </div>
                  </label>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">Voice Type</label>
                    <select
                      value={voiceAlerts.voiceType}
                      onChange={(e) => setVoiceAlerts({...voiceAlerts, voiceType: e.target.value})}
                      className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="female">Female</option>
                      <option value="male">Male</option>
                      <option value="neutral">Neutral</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">Speech Speed</label>
                    <select
                      value={voiceAlerts.speed}
                      onChange={(e) => setVoiceAlerts({...voiceAlerts, speed: e.target.value})}
                      className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="slow">Slow</option>
                      <option value="normal">Normal</option>
                      <option value="fast">Fast</option>
                    </select>
                  </div>

                  <label className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={voiceAlerts.criticalOnly}
                        onChange={(e) => setVoiceAlerts({...voiceAlerts, criticalOnly: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                      />
                      <div>
                        <div className="font-medium text-secondary-900">Critical Alerts Only</div>
                        <div className="text-sm text-secondary-600">Only voice alerts for high-priority risks</div>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <h5 className="font-medium text-secondary-900 mb-3">Voice Assistant Integration</h5>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <span className="text-blue-600 font-bold">A</span>
                      </div>
                      <div>
                        <div className="font-medium text-blue-900">Amazon Alexa</div>
                        <div className="text-sm text-blue-700">Voice-controlled risk updates</div>
                      </div>
                    </div>
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={voiceAlerts.alexaEnabled}
                        onChange={(e) => setVoiceAlerts({...voiceAlerts, alexaEnabled: e.target.checked})}
                        className="w-5 h-5 text-blue-600 border-blue-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-blue-700">Enable Alexa integration</span>
                    </label>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <span className="text-green-600 font-bold">G</span>
                      </div>
                      <div>
                        <div className="font-medium text-green-900">Google Assistant</div>
                        <div className="text-sm text-green-700">Hands-free risk monitoring</div>
                      </div>
                    </div>
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={voiceAlerts.googleAssistantEnabled}
                        onChange={(e) => setVoiceAlerts({...voiceAlerts, googleAssistantEnabled: e.target.checked})}
                        className="w-5 h-5 text-green-600 border-green-300 rounded focus:ring-green-500"
                      />
                      <span className="text-sm text-green-700">Enable Google Assistant</span>
                    </label>
                  </div>

                  <button
                    onClick={testVoiceAlert}
                    disabled={!voiceAlerts.enabled}
                    className="w-full btn-primary flex items-center justify-center gap-2"
                  >
                    <Mic className="w-4 h-4" />
                    Test Voice Alert
                  </button>
                </div>
              </div>
            </div>

            {/* Voice Commands */}
            <div className="mt-6">
              <h5 className="font-medium text-secondary-900 mb-3">Supported Voice Commands</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-secondary-50 rounded-lg">
                  <div className="font-medium text-secondary-900 mb-1">Risk Status</div>
                  <div className="text-sm text-secondary-600">"What's the risk level for Apple?"</div>
                </div>
                <div className="p-3 bg-secondary-50 rounded-lg">
                  <div className="font-medium text-secondary-900 mb-1">Alert Summary</div>
                  <div className="text-sm text-secondary-600">"Summarize today's alerts"</div>
                </div>
                <div className="p-3 bg-secondary-50 rounded-lg">
                  <div className="font-medium text-secondary-900 mb-1">Watchlist</div>
                  <div className="text-sm text-secondary-600">"Check my watchlist status"</div>
                </div>
                <div className="p-3 bg-secondary-50 rounded-lg">
                  <div className="font-medium text-secondary-900 mb-1">Predictions</div>
                  <div className="text-sm text-secondary-600">"Any layoff predictions for this week?"</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SMS Alerts */}
      {activeTab === 'sms-alerts' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Smartphone className="w-4 h-4" />
              SMS Critical Risk Notifications
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-medium text-secondary-900 mb-3">SMS Configuration</h5>
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={smsAlerts.enabled}
                        onChange={(e) => setSmsAlerts({...smsAlerts, enabled: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                      />
                      <div>
                        <div className="font-medium text-secondary-900">Enable SMS Alerts</div>
                        <div className="text-sm text-secondary-600">Critical risk notifications via text</div>
                      </div>
                    </div>
                  </label>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={smsAlerts.phoneNumber}
                      onChange={(e) => setSmsAlerts({...smsAlerts, phoneNumber: e.target.value})}
                      className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="+1234567890"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">Daily Rate Limit</label>
                    <select
                      value={smsAlerts.rateLimit}
                      onChange={(e) => setSmsAlerts({...smsAlerts, rateLimit: parseInt(e.target.value)})}
                      className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value={3}>3 messages per day</option>
                      <option value={5}>5 messages per day</option>
                      <option value={10}>10 messages per day</option>
                      <option value={20}>20 messages per day</option>
                      <option value={50}>Unlimited</option>
                    </select>
                  </div>

                  <label className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={smsAlerts.criticalOnly}
                        onChange={(e) => setSmsAlerts({...smsAlerts, criticalOnly: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                      />
                      <div>
                        <div className="font-medium text-secondary-900">Critical Alerts Only</div>
                        <div className="text-sm text-secondary-600">Only SMS for high-priority risks</div>
                      </div>
                    </div>
                  </label>

                  <label className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={smsAlerts.internationalEnabled}
                        onChange={(e) => setSmsAlerts({...smsAlerts, internationalEnabled: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                      />
                      <div>
                        <div className="font-medium text-secondary-900">International Numbers</div>
                        <div className="text-sm text-secondary-600">Allow SMS to international numbers</div>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <h5 className="font-medium text-secondary-900 mb-3">SMS Templates</h5>
                <div className="space-y-4">
                  <div className="p-4 bg-danger-50 rounded-lg border border-danger-200">
                    <div className="font-medium text-danger-900 mb-2">Critical Alert Template</div>
                    <div className="text-sm text-danger-700 mb-3">
                      "🚨 CRITICAL: {'{company}'} risk score {'{score}'}% (↑{'{change}'}%). Immediate attention required. View details: {'{link}'}"
                    </div>
                    <div className="text-xs text-danger-600">
                      Variables: {'{company}'}, {'{score}'}, {'{change}'}, {'{link}'}
                    </div>
                  </div>

                  <div className="p-4 bg-warning-50 rounded-lg border border-warning-200">
                    <div className="font-medium text-warning-900 mb-2">Warning Alert Template</div>
                    <div className="text-sm text-warning-700 mb-3">
                      "⚠️ WARNING: {'{company}'} risk level increased to {'{level}'}. Monitor closely. Details: {'{link}'}"
                    </div>
                    <div className="text-xs text-warning-600">
                      Variables: {'{company}'}, {'{level}'}, {'{link}'}
                    </div>
                  </div>

                  <button
                    onClick={sendTestSMS}
                    disabled={!smsAlerts.enabled}
                    className="w-full btn-primary flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Send Test SMS
                  </button>
                </div>
              </div>
            </div>

            {/* SMS History */}
            <div className="mt-6">
              <h5 className="font-medium text-secondary-900 mb-3">Recent SMS Alerts</h5>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                  <div>
                    <div className="font-medium text-secondary-900">TechCorp Inc. - Critical Risk</div>
                    <div className="text-sm text-secondary-600">Sent to +1234567890 • 2 hours ago</div>
                  </div>
                  <span className="text-xs text-success-600">Delivered</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                  <div>
                    <div className="font-medium text-secondary-900">Apple Inc. - Risk Threshold</div>
                    <div className="text-sm text-secondary-600">Sent to +1234567890 • 5 hours ago</div>
                  </div>
                  <span className="text-xs text-success-600">Delivered</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Email Digests */}
      {activeTab === 'email-digests' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email Digest Reports
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-medium text-secondary-900 mb-3">Digest Configuration</h5>
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={emailDigests.enabled}
                        onChange={(e) => setEmailDigests({...emailDigests, enabled: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                      />
                      <div>
                        <div className="font-medium text-secondary-900">Enable Email Digests</div>
                        <div className="text-sm text-secondary-600">Regular summary reports via email</div>
                      </div>
                    </div>
                  </label>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">Frequency</label>
                    <select
                      value={emailDigests.frequency}
                      onChange={(e) => setEmailDigests({...emailDigests, frequency: e.target.value})}
                      className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="biweekly">Bi-weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">Delivery Time</label>
                    <input
                      type="time"
                      value={emailDigests.time}
                      onChange={(e) => setEmailDigests({...emailDigests, time: e.target.value})}
                      className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">Timezone</label>
                    <select
                      value={emailDigests.timezone}
                      onChange={(e) => setEmailDigests({...emailDigests, timezone: e.target.value})}
                      className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="UTC">UTC</option>
                      <option value="EST">Eastern Time</option>
                      <option value="PST">Pacific Time</option>
                      <option value="GMT">GMT</option>
                      <option value="CET">Central European Time</option>
                    </select>
                  </div>

                  <label className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={emailDigests.includeCharts}
                        onChange={(e) => setEmailDigests({...emailDigests, includeCharts: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                      />
                      <div>
                        <div className="font-medium text-secondary-900">Include Charts</div>
                        <div className="text-sm text-secondary-600">Add visual charts to digest</div>
                      </div>
                    </div>
                  </label>

                  <label className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={emailDigests.includeRecommendations}
                        onChange={(e) => setEmailDigests({...emailDigests, includeRecommendations: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                      />
                      <div>
                        <div className="font-medium text-secondary-900">Include AI Recommendations</div>
                        <div className="text-sm text-secondary-600">Add AI-powered insights</div>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <h5 className="font-medium text-secondary-900 mb-3">Email Preview</h5>
                <div className="space-y-4">
                  <div className="p-4 bg-white border border-secondary-200 rounded-lg">
                    <div className="border-b border-secondary-200 pb-3 mb-3">
                      <h6 className="font-semibold text-secondary-900">Daily Risk Digest - March 26, 2024</h6>
                      <p className="text-sm text-secondary-600">Your personalized layoff risk intelligence summary</p>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <h7 className="font-medium text-secondary-900">📊 Key Metrics</h7>
                        <ul className="text-sm text-secondary-600 mt-1">
                          <li>• 5 companies on high-risk watchlist</li>
                          <li>• 2 critical alerts requiring attention</li>
                          <li>• 12% average risk increase in tech sector</li>
                        </ul>
                      </div>
                      <div>
                        <h7 className="font-medium text-secondary-900">🔔 Recent Alerts</h7>
                        <ul className="text-sm text-secondary-600 mt-1">
                          <li>• TechCorp Inc.: Risk score up 25%</li>
                          <li>• Apple Inc.: Threshold breach detected</li>
                          <li>• Market volatility increased 15%</li>
                        </ul>
                      </div>
                      <div>
                        <h7 className="font-medium text-secondary-900">🤖 AI Insights</h7>
                        <p className="text-sm text-secondary-600 mt-1">
                          Pattern detected: 3 tech companies showing similar risk trajectories. Recommend sector-wide monitoring.
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={sendTestEmail}
                    disabled={!emailDigests.enabled}
                    className="w-full btn-primary flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Send Test Email
                  </button>
                </div>
              </div>
            </div>

            {/* Custom Recipients */}
            <div className="mt-6">
              <h5 className="font-medium text-secondary-900 mb-3">Additional Recipients</h5>
              <div className="flex gap-4">
                <input
                  type="email"
                  placeholder="Add email address..."
                  className="flex-1 px-4 py-3 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
                <button className="btn-secondary">
                  <Plus className="w-4 h-4 inline mr-2" />
                  Add Recipient
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedAlerts;
