import React, { useState, useEffect } from 'react';
import { Bell, Mail, Smartphone, Monitor, Settings, Heart, Eye, Wallet, Plus, X, Check, AlertCircle, User, Users, Shield, CheckCircle } from 'lucide-react';
import { layoffService } from '../services/layoffService';

const Personalization = ({ companyData }) => {
  const [activeTab, setActiveTab] = useState('watchlist');
  const [watchlist, setWatchlist] = useState([]);
  const [alertPreferences, setAlertPreferences] = useState({
    email: true,
    sms: false,
    push: true,
    frequency: 'daily',
    riskThreshold: 50
  });
  const [riskThresholds, setRiskThresholds] = useState({
    lowRisk: 30,
    mediumRisk: 50,
    highRisk: 70,
    criticalRisk: 85
  });
  const [portfolioConnected, setPortfolioConnected] = useState(false);
  const [portfolioData, setPortfolioData] = useState(null);
  const [newWatchlistItem, setNewWatchlistItem] = useState('');

  // Mock watchlist data
  const generateWatchlistData = () => {
    return [
      {
        id: 1,
        company: 'Apple Inc.',
        ticker: 'AAPL',
        riskScore: 45,
        riskLevel: 'medium',
        lastUpdated: '2024-03-26 10:30 AM',
        alerts: 3,
        notes: 'Key portfolio holding, monitor closely',
        notifications: {
          email: true,
          sms: false,
          push: true
        }
      },
      {
        id: 2,
        company: 'Microsoft Corp.',
        ticker: 'MSFT',
        riskScore: 38,
        riskLevel: 'low',
        lastUpdated: '2024-03-26 09:45 AM',
        alerts: 1,
        notes: 'Stable performer, low maintenance',
        notifications: {
          email: false,
          sms: false,
          push: true
        }
      },
      {
        id: 3,
        company: 'Tesla Inc.',
        ticker: 'TSLA',
        riskScore: 68,
        riskLevel: 'high',
        lastUpdated: '2024-03-26 11:15 AM',
        alerts: 7,
        notes: 'High volatility, requires attention',
        notifications: {
          email: true,
          sms: true,
          push: true
        }
      },
      {
        id: 4,
        company: 'Google Inc.',
        ticker: 'GOOGL',
        riskScore: 52,
        riskLevel: 'medium',
        lastUpdated: '2024-03-26 08:20 AM',
        alerts: 2,
        notes: 'Tech sector exposure',
        notifications: {
          email: true,
          sms: false,
          push: true
        }
      }
    ];
  };

  useEffect(() => {
    setWatchlist(generateWatchlistData());
  }, []);

  const addToWatchlist = () => {
    if (!newWatchlistItem.trim()) return;

    const newItem = {
      id: Date.now(),
      company: newWatchlistItem,
      ticker: newWatchlistItem.toUpperCase().replace(/\s+/g, ''),
      riskScore: Math.floor(Math.random() * 40) + 30,
      riskLevel: 'medium',
      lastUpdated: new Date().toLocaleString(),
      alerts: 0,
      notes: '',
      notifications: {
        email: alertPreferences.email,
        sms: alertPreferences.sms,
        push: alertPreferences.push
      }
    };

    setWatchlist([...watchlist, newItem]);
    setNewWatchlistItem('');
  };

  const removeFromWatchlist = (id) => {
    setWatchlist(watchlist.filter(item => item.id !== id));
  };

  const updateWatchlistItem = (id, field, value) => {
    setWatchlist(watchlist.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const connectPortfolio = () => {
    // Simulate portfolio connection
    setPortfolioConnected(true);
    setPortfolioData({
      broker: 'Fidelity',
      accountType: 'Individual',
      totalValue: 1250000,
      holdings: [
        { symbol: 'AAPL', shares: 50, value: 8500 },
        { symbol: 'MSFT', shares: 100, value: 12000 },
        { symbol: 'GOOGL', shares: 30, value: 4500 }
      ],
      lastSync: new Date().toLocaleString()
    });
  };

  const disconnectPortfolio = () => {
    setPortfolioConnected(false);
    setPortfolioData(null);
  };

  const getRiskColor = (score) => {
    if (score >= riskThresholds.criticalRisk) return 'text-critical-600 bg-critical-50';
    if (score >= riskThresholds.highRisk) return 'text-danger-600 bg-danger-50';
    if (score >= riskThresholds.mediumRisk) return 'text-warning-600 bg-warning-50';
    return 'text-success-600 bg-success-50';
  };

  const getRiskLevel = (score) => {
    if (score >= riskThresholds.criticalRisk) return 'Critical';
    if (score >= riskThresholds.highRisk) return 'High';
    if (score >= riskThresholds.mediumRisk) return 'Medium';
    return 'Low';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <Settings className="w-5 h-5 text-primary-600" />
          Personalization & Preferences
        </h3>
        <div className="text-sm text-secondary-600">
          Customize your monitoring experience
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-secondary-100 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('watchlist')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'watchlist' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Heart className="w-4 h-4 inline mr-2" />
          Watch Lists
        </button>
        <button
          onClick={() => setActiveTab('alerts')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'alerts' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Bell className="w-4 h-4 inline mr-2" />
          Alert Preferences
        </button>
        <button
          onClick={() => setActiveTab('thresholds')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'thresholds' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Shield className="w-4 h-4 inline mr-2" />
          Risk Thresholds
        </button>
        <button
          onClick={() => setActiveTab('portfolio')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'portfolio' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Wallet className="w-4 h-4 inline mr-2" />
          Portfolio Integration
        </button>
      </div>

      {/* Watch Lists */}
      {activeTab === 'watchlist' && (
        <div className="space-y-6">
          {/* Add to Watchlist */}
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Company to Watchlist
            </h4>
            <div className="flex gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  value={newWatchlistItem}
                  onChange={(e) => setNewWatchlistItem(e.target.value)}
                  placeholder="Enter company name (e.g., Apple Inc.)"
                  className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              <button
                onClick={addToWatchlist}
                disabled={!newWatchlistItem.trim()}
                className="btn-primary flex items-center gap-2 px-6"
              >
                <Plus className="w-4 h-4" />
                Add to Watchlist
              </button>
            </div>
          </div>

          {/* Watchlist Items */}
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Heart className="w-4 h-4" />
                My Watchlist ({watchlist.length} companies)
              </span>
              <span className="text-sm text-secondary-600">
                {watchlist.filter(item => item.riskScore >= 50).length} high risk
              </span>
            </h4>
            <div className="space-y-4">
              {watchlist.map((item) => (
                <div key={item.id} className="p-4 bg-secondary-50 rounded-lg border border-secondary-200">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h5 className="font-semibold text-secondary-900">{item.company}</h5>
                        <span className="px-2 py-1 bg-secondary-100 rounded-full text-xs font-medium text-secondary-700">
                          {item.ticker}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(item.riskScore)}`}>
                          {getRiskLevel(item.riskScore)} ({item.riskScore})
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-secondary-600 mb-3">
                        <span>Updated: {item.lastUpdated}</span>
                        <span>•</span>
                        <span>{item.alerts} alerts</span>
                      </div>
                      <div className="space-y-2">
                        <textarea
                          value={item.notes}
                          onChange={(e) => updateWatchlistItem(item.id, 'notes', e.target.value)}
                          placeholder="Add notes about this company..."
                          className="w-full px-3 py-2 border border-secondary-200 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
                          rows="2"
                        />
                        <div className="flex items-center gap-4 text-sm">
                          <label className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={item.notifications.email}
                              onChange={(e) => updateWatchlistItem(item.id, 'notifications', {...item.notifications, email: e.target.checked})}
                              className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                            />
                            <Mail className="w-4 h-4 text-secondary-600" />
                            <span>Email</span>
                          </label>
                          <label className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={item.notifications.sms}
                              onChange={(e) => updateWatchlistItem(item.id, 'notifications', {...item.notifications, sms: e.target.checked})}
                              className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                            />
                            <Smartphone className="w-4 h-4 text-secondary-600" />
                            <span>SMS</span>
                          </label>
                          <label className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={item.notifications.push}
                              onChange={(e) => updateWatchlistItem(item.id, 'notifications', {...item.notifications, push: e.target.checked})}
                              className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                            />
                            <Monitor className="w-4 h-4 text-secondary-600" />
                            <span>Push</span>
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => removeFromWatchlist(item.id)}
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
      )}

      {/* Alert Preferences */}
      {activeTab === 'alerts' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Notification Preferences
            </h4>
            
            <div className="space-y-6">
              {/* Notification Channels */}
              <div>
                <h5 className="font-medium text-secondary-900 mb-3">Notification Channels</h5>
                <div className="space-y-3">
                  <label className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg border border-secondary-200">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={alertPreferences.email}
                        onChange={(e) => setAlertPreferences({...alertPreferences, email: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                      />
                      <Mail className="w-5 h-5 text-secondary-600" />
                      <div>
                        <div className="font-medium text-secondary-900">Email Notifications</div>
                        <div className="text-sm text-secondary-600">Receive daily risk summaries via email</div>
                      </div>
                    </div>
                  </label>
                  
                  <label className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg border border-secondary-200">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={alertPreferences.sms}
                        onChange={(e) => setAlertPreferences({...alertPreferences, sms: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                      />
                      <Smartphone className="w-5 h-5 text-secondary-600" />
                      <div>
                        <div className="font-medium text-secondary-900">SMS Alerts</div>
                        <div className="text-sm text-secondary-600">Critical risk alerts via text message</div>
                      </div>
                    </div>
                  </label>
                  
                  <label className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg border border-secondary-200">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={alertPreferences.push}
                        onChange={(e) => setAlertPreferences({...alertPreferences, push: e.target.checked})}
                        className="w-5 h-5 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                      />
                      <Monitor className="w-5 h-5 text-secondary-600" />
                      <div>
                        <div className="font-medium text-secondary-900">Push Notifications</div>
                        <div className="text-sm text-secondary-600">Real-time browser notifications</div>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Frequency */}
              <div>
                <h5 className="font-medium text-secondary-900 mb-3">Alert Frequency</h5>
                <select
                  value={alertPreferences.frequency}
                  onChange={(e) => setAlertPreferences({...alertPreferences, frequency: e.target.value})}
                  className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="realtime">Real-time</option>
                  <option value="hourly">Hourly</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>

              {/* Default Risk Threshold */}
              <div>
                <h5 className="font-medium text-secondary-900 mb-3">Default Alert Threshold</h5>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={alertPreferences.riskThreshold}
                    onChange={(e) => setAlertPreferences({...alertPreferences, riskThreshold: parseInt(e.target.value)})}
                    className="flex-1"
                  />
                  <div className="w-20 text-center">
                    <div className="text-lg font-bold text-primary-600">{alertPreferences.riskThreshold}</div>
                    <div className="text-xs text-secondary-600">Risk Score</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-secondary-600">
                  <span>Alert when risk score exceeds threshold</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom Risk Thresholds */}
      {activeTab === 'thresholds' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Personalized Risk Tolerance
            </h4>
            
            <div className="space-y-6">
              <div className="text-sm text-secondary-600 mb-4">
                Customize your personal risk tolerance levels. These will be used to color-code and categorize risk scores.
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium text-secondary-900">Low Risk Threshold</div>
                    <div className="text-sm text-secondary-600">Score below this is considered low risk</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={riskThresholds.lowRisk}
                      onChange={(e) => setRiskThresholds({...riskThresholds, lowRisk: parseInt(e.target.value)})}
                      className="w-32"
                    />
                    <div className="w-16 text-center">
                      <div className="text-lg font-bold text-success-600">{riskThresholds.lowRisk}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium text-secondary-900">Medium Risk Threshold</div>
                    <div className="text-sm text-secondary-600">Score between low and medium</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={riskThresholds.mediumRisk}
                      onChange={(e) => setRiskThresholds({...riskThresholds, mediumRisk: parseInt(e.target.value)})}
                      className="w-32"
                    />
                    <div className="w-16 text-center">
                      <div className="text-lg font-bold text-warning-600">{riskThresholds.mediumRisk}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium text-secondary-900">High Risk Threshold</div>
                    <div className="text-sm text-secondary-600">Score between medium and high</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={riskThresholds.highRisk}
                      onChange={(e) => setRiskThresholds({...riskThresholds, highRisk: parseInt(e.target.value)})}
                      className="w-32"
                    />
                    <div className="w-16 text-center">
                      <div className="text-lg font-bold text-danger-600">{riskThresholds.highRisk}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium text-secondary-900">Critical Risk Threshold</div>
                    <div className="text-sm text-secondary-600">Score above this is critical</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={riskThresholds.criticalRisk}
                      onChange={(e) => setRiskThresholds({...riskThresholds, criticalRisk: parseInt(e.target.value)})}
                      className="w-32"
                    />
                    <div className="w-16 text-center">
                      <div className="text-lg font-bold text-critical-600">{riskThresholds.criticalRisk}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preset Options */}
              <div>
                <h5 className="font-medium text-secondary-900 mb-3">Quick Presets</h5>
                <div className="flex gap-2">
                  <button
                    onClick={() => setRiskThresholds({ lowRisk: 25, mediumRisk: 45, highRisk: 65, criticalRisk: 80 })}
                    className="px-4 py-2 bg-primary-100 hover:bg-primary-200 rounded-lg text-sm font-medium text-primary-700 transition-colors"
                  >
                    Conservative
                  </button>
                  <button
                    onClick={() => setRiskThresholds({ lowRisk: 30, mediumRisk: 50, highRisk: 70, criticalRisk: 85 })}
                    className="px-4 py-2 bg-secondary-100 hover:bg-secondary-200 rounded-lg text-sm font-medium text-secondary-700 transition-colors"
                  >
                    Balanced
                  </button>
                  <button
                    onClick={() => setRiskThresholds({ lowRisk: 40, mediumRisk: 60, highRisk: 80, criticalRisk: 90 })}
                    className="px-4 py-2 bg-warning-100 hover:bg-warning-200 rounded-lg text-sm font-medium text-warning-700 transition-colors"
                  >
                    Aggressive
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Portfolio Integration */}
      {activeTab === 'portfolio' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Wallet className="w-4 h-4" />
              Portfolio Integration
            </h4>
            
            {portfolioConnected ? (
              <div className="space-y-6">
                <div className="p-4 bg-success-50 rounded-lg border border-success-200">
                  <div className="flex items-center gap-3 mb-3">
                    <CheckCircle className="w-5 h-5 text-success-600" />
                    <div>
                      <div className="font-medium text-success-900">Portfolio Connected</div>
                      <div className="text-sm text-success-700">{portfolioData?.broker} {portfolioData?.accountType}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <div className="text-secondary-600">Total Value</div>
                      <div className="font-semibold text-secondary-900">${portfolioData?.totalValue?.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-secondary-600">Holdings</div>
                      <div className="font-semibold text-secondary-900">{portfolioData?.holdings?.length}</div>
                    </div>
                    <div>
                      <div className="text-secondary-600">Last Sync</div>
                      <div className="font-semibold text-secondary-900">{portfolioData?.lastSync}</div>
                    </div>
                    <div>
                      <div className="text-secondary-600">Status</div>
                      <div className="font-semibold text-success-900">Active</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h5 className="font-medium text-secondary-900">Current Holdings</h5>
                  <div className="space-y-3">
                    {portfolioData?.holdings?.map((holding, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div>
                            <div className="font-medium text-secondary-900">{holding.symbol}</div>
                            <div className="text-sm text-secondary-600">{holding.shares} shares</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-secondary-900">${holding.value.toLocaleString()}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={disconnectPortfolio}
                  className="btn-secondary"
                >
                  Disconnect Portfolio
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="p-8 text-center bg-secondary-50 rounded-lg border border-secondary-200">
                  <Wallet className="w-12 h-12 text-secondary-400 mx-auto mb-4" />
                  <h5 className="font-semibold text-secondary-900 mb-2">Connect Your Portfolio</h5>
                  <p className="text-secondary-600 mb-4">
                    Connect your brokerage account to track your investments alongside risk analysis
                  </p>
                  <div className="space-y-3">
                    <div className="text-sm text-secondary-600">
                      <strong>Supported brokers:</strong> Fidelity, Charles Schwab, E*TRADE, Robinhood, and more
                    </div>
                    <div className="text-sm text-secondary-600">
                      <strong>Features:</strong> Real-time sync, risk alerts, portfolio analysis
                    </div>
                  </div>
                  <button
                    onClick={connectPortfolio}
                    className="btn-primary"
                  >
                    <Wallet className="w-4 h-4 inline mr-2" />
                    Connect Portfolio
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <Eye className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h6 className="font-medium text-blue-900 text-center">Real-Time Sync</h6>
                    <p className="text-sm text-blue-700 text-center">Automatic portfolio updates</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <AlertCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <h6 className="font-medium text-green-900 text-center">Risk Alerts</h6>
                    <p className="text-sm text-green-700 text-center">Notifications for your holdings</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <h6 className="font-medium text-purple-900 text-center">Analytics</h6>
                    <p className="text-sm text-purple-700 text-center">Portfolio risk analysis</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Personalization;
