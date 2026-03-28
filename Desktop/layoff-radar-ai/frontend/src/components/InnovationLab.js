import React, { useState, useEffect } from 'react';
import { Zap, Cpu, Box, Headphones, Eye, TrendingUp, Users, Target, DollarSign, Award, BarChart3, Activity, CheckCircle, AlertTriangle, Globe, Shield, Database, Cloud, Brain, Sparkles, Layers, Cube } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart as RechartsPieChart, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const InnovationLab = ({ companyData }) => {
  const [activeTab, setActiveTab] = useState('cutting-edge');
  const [featureStatus, setFeatureStatus] = useState({
    blockchain: { enabled: false, progress: 0, status: 'beta' },
    quantum: { enabled: false, progress: 0, status: 'research' },
    arvr: { enabled: false, progress: 0, status: 'alpha' },
    voice: { enabled: true, progress: 75, status: 'production' }
  });

  // Mock success metrics data
  const generateSuccessMetrics = () => {
    return {
      kpis: [
        {
          id: 'user-engagement',
          title: 'User Engagement',
          value: 85420,
          change: 12.5,
          target: 100000,
          unit: 'Daily Active Users',
          trend: 'up',
          status: 'good'
        },
        {
          id: 'session-duration',
          title: 'Session Duration',
          value: 8.4,
          change: 18.2,
          target: 10,
          unit: 'Minutes',
          trend: 'up',
          status: 'excellent'
        },
        {
          id: 'data-accuracy',
          title: 'Data Accuracy',
          value: 94.2,
          change: 3.8,
          target: 95,
          unit: '%',
          trend: 'up',
          status: 'good'
        },
        {
          id: 'prediction-accuracy',
          title: 'Prediction Accuracy',
          value: 87.6,
          change: 5.4,
          target: 90,
          unit: '%',
          trend: 'up',
          status: 'good'
        }
      ],
      customerSatisfaction: {
        nps: 72,
        retention: 89.3,
        satisfaction: 4.2,
        supportRating: 4.6,
        change: 8.1
      },
      revenueGrowth: {
        totalRevenue: 2840000,
        monthlyGrowth: 15.8,
        enterpriseDeals: 42,
        subscriptionRevenue: 1840000,
        enterpriseRevenue: 1000000,
        projections: {
          '3months': 3200000,
          '6months': 4100000,
          '12months': 6800000
        }
      }
    };
  };

  const [successMetrics, setSuccessMetrics] = useState(generateSuccessMetrics());

  // Blockchain integration data
  const blockchainFeatures = [
    {
      title: 'Immutable Audit Trails',
      description: 'Tamper-proof audit logs using blockchain technology',
      status: 'beta',
      progress: 65,
      benefits: [
        'Unchangeable audit records',
        'Complete transparency',
        'Regulatory compliance',
        'Trust verification'
      ],
      technical: [
        'Ethereum smart contracts',
        'IPFS for data storage',
        'Web3 integration',
        'Decentralized verification'
      ]
    },
    {
      title: 'Decentralized Data Marketplace',
      description: 'Peer-to-peer data sharing with blockchain verification',
      status: 'alpha',
      progress: 35,
      benefits: [
        'Data sovereignty',
        'Fair compensation',
        'Quality verification',
        'Privacy protection'
      ],
      technical: [
        'Data NFTs',
        'Smart contract governance',
        'Token-based incentives',
        'Privacy-preserving computation'
      ]
    }
  ];

  // Quantum computing features
  const quantumFeatures = [
    {
      title: 'Quantum Risk Modeling',
      description: 'Leverage quantum computing for complex risk calculations',
      status: 'research',
      progress: 20,
      benefits: [
        'Exponential speedup',
        'Complex pattern recognition',
        'Advanced optimization',
        'Future-proof technology'
      ],
      applications: [
        'Portfolio optimization',
        'Risk factor analysis',
        'Market simulation',
        'Predictive modeling'
      ]
    },
    {
      title: 'Quantum-Resistant Security',
      description: 'Post-quantum cryptography for data protection',
      status: 'research',
      progress: 15,
      benefits: [
        'Future security',
        'Quantum attack resistance',
        'Long-term protection',
        'Competitive advantage'
      ],
      applications: [
        'Data encryption',
        'Secure communications',
        'Identity protection',
        'Transaction security'
      ]
    }
  ];

  // AR/VR features
  const arvrFeatures = [
    {
      title: 'Immersive Data Visualization',
      description: '3D virtual environments for data exploration',
      status: 'alpha',
      progress: 45,
      benefits: [
        'Intuitive understanding',
        'Spatial data analysis',
        'Collaborative exploration',
        'Enhanced insights'
      ],
      platforms: [
        'Oculus Quest',
        'HoloLens',
        'Magic Leap',
        'WebXR browsers'
      ]
    },
    {
      title: 'AR Risk Overlays',
      description: 'Augmented reality risk indicators in real environments',
      status: 'beta',
      progress: 60,
      benefits: [
        'Contextual information',
        'Real-time monitoring',
        'Spatial awareness',
        'Enhanced decision making'
      ],
      platforms: [
        'Mobile AR',
        'Smart glasses',
        'Tablet AR',
        'Desktop AR'
      ]
    }
  ];

  // Voice interface features
  const voiceFeatures = [
    {
      title: 'Natural Language Analysis',
      description: 'Conversational AI for risk analysis',
      status: 'production',
      progress: 85,
      capabilities: [
        'Natural conversation',
        'Context understanding',
        'Multi-language support',
        'Emotion recognition'
      ]
    },
    {
      title: 'Voice-Activated Commands',
      description: 'Hands-free operation through voice commands',
      status: 'production',
      progress: 90,
      capabilities: [
        'System control',
        'Data queries',
        'Report generation',
        'Alert management'
      ]
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'production': return 'text-success-600 bg-success-50';
      case 'beta': return 'text-primary-600 bg-primary-50';
      case 'alpha': return 'text-warning-600 bg-warning-50';
      case 'research': return 'text-secondary-600 bg-secondary-50';
      default: return 'text-secondary-600 bg-secondary-50';
    }
  };

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-success-600' : trend === 'down' ? 'text-danger-600' : 'text-secondary-600';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'excellent': return <CheckCircle className="w-4 h-4 text-success-600" />;
      case 'good': return <CheckCircle className="w-4 h-4 text-primary-600" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-warning-600" />;
      default: return <Activity className="w-4 h-4 text-secondary-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary-600" />
          Innovation Lab
        </h3>
        <div className="text-sm text-secondary-600">
          Cutting-edge features and success metrics
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-secondary-100 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('cutting-edge')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'cutting-edge' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Zap className="w-4 h-4 inline mr-2" />
          Cutting-Edge Features
        </button>
        <button
          onClick={() => setActiveTab('success-metrics')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'success-metrics' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <BarChart3 className="w-4 h-4 inline mr-2" />
          Success Metrics
        </button>
      </div>

      {/* Cutting-Edge Features */}
      {activeTab === 'cutting-edge' && (
        <div className="space-y-6">
          {/* Feature Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="content-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Database className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h5 className="font-semibold text-secondary-900">Blockchain</h5>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(featureStatus.blockchain.status)}`}>
                    {featureStatus.blockchain.status}
                  </span>
                </div>
              </div>
              <div className="text-sm text-secondary-600 mb-2">Immutable audit trails</div>
              <div className="text-2xl font-bold text-primary-600">{featureStatus.blockchain.progress}%</div>
            </div>

            <div className="content-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-accent-600" />
                </div>
                <div>
                  <h5 className="font-semibold text-secondary-900">Quantum</h5>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(featureStatus.quantum.status)}`}>
                    {featureStatus.quantum.status}
                  </span>
                </div>
              </div>
              <div className="text-sm text-secondary-600 mb-2">Advanced risk modeling</div>
              <div className="text-2xl font-bold text-accent-600">{featureStatus.quantum.progress}%</div>
            </div>

            <div className="content-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center">
                  <Box className="w-6 h-6 text-success-600" />
                </div>
                <div>
                  <h5 className="font-semibold text-secondary-900">AR/VR</h5>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(featureStatus.arvr.status)}`}>
                    {featureStatus.arvr.status}
                  </span>
                </div>
              </div>
              <div className="text-sm text-secondary-600 mb-2">Immersive visualization</div>
              <div className="text-2xl font-bold text-success-600">{featureStatus.arvr.progress}%</div>
            </div>

            <div className="content-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center">
                  <Headphones className="w-6 h-6 text-warning-600" />
                </div>
                <div>
                  <h5 className="font-semibold text-secondary-900">Voice</h5>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(featureStatus.voice.status)}`}>
                    {featureStatus.voice.status}
                  </span>
                </div>
              </div>
              <div className="text-sm text-secondary-600 mb-2">Hands-free analysis</div>
              <div className="text-2xl font-bold text-warning-600">{featureStatus.voice.progress}%</div>
            </div>
          </div>

          {/* Detailed Feature Cards */}
          <div className="space-y-6">
            {/* Blockchain Integration */}
            <div className="content-card">
              <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
                <Database className="w-5 h-5 text-primary-600" />
                Blockchain Integration
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {blockchainFeatures.map((feature, index) => (
                  <div key={index} className="p-4 bg-primary-50 rounded-lg">
                    <h5 className="font-medium text-primary-900 mb-2">{feature.title}</h5>
                    <p className="text-sm text-primary-700 mb-3">{feature.description}</p>
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(feature.status)}`}>
                        {feature.status}
                      </span>
                      <div className="flex-1 bg-primary-200 rounded-full h-2">
                        <div 
                          className="bg-primary-600 h-2 rounded-full"
                          style={{ width: `${feature.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-primary-900">{feature.progress}%</span>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <h6 className="font-medium text-primary-900 mb-1">Key Benefits</h6>
                        <ul className="space-y-1">
                          {feature.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-primary-700">
                              <CheckCircle className="w-3 h-3 text-primary-600 mt-0.5 flex-shrink-0" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h6 className="font-medium text-primary-900 mb-1">Technical Implementation</h6>
                        <div className="flex flex-wrap gap-2">
                          {feature.technical.map((tech, idx) => (
                            <span key={idx} className="px-2 py-1 bg-primary-100 rounded-full text-xs font-medium text-primary-700">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantum Computing */}
            <div className="content-card">
              <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-accent-600" />
                Quantum Computing
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {quantumFeatures.map((feature, index) => (
                  <div key={index} className="p-4 bg-accent-50 rounded-lg">
                    <h5 className="font-medium text-accent-900 mb-2">{feature.title}</h5>
                    <p className="text-sm text-accent-700 mb-3">{feature.description}</p>
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(feature.status)}`}>
                        {feature.status}
                      </span>
                      <div className="flex-1 bg-accent-200 rounded-full h-2">
                        <div 
                          className="bg-accent-600 h-2 rounded-full"
                          style={{ width: `${feature.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-accent-900">{feature.progress}%</span>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <h6 className="font-medium text-accent-900 mb-1">Key Benefits</h6>
                        <ul className="space-y-1">
                          {feature.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-accent-700">
                              <CheckCircle className="w-3 h-3 text-accent-600 mt-0.5 flex-shrink-0" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h6 className="font-medium text-accent-900 mb-1">Applications</h6>
                        <div className="flex flex-wrap gap-2">
                          {feature.applications.map((app, idx) => (
                            <span key={idx} className="px-2 py-1 bg-accent-100 rounded-full text-xs font-medium text-accent-700">
                              {app}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AR/VR Visualization */}
            <div className="content-card">
              <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
                <Box className="w-5 h-5 text-success-600" />
                AR/VR Visualization
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {arvrFeatures.map((feature, index) => (
                  <div key={index} className="p-4 bg-success-50 rounded-lg">
                    <h5 className="font-medium text-success-900 mb-2">{feature.title}</h5>
                    <p className="text-sm text-success-700 mb-3">{feature.description}</p>
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(feature.status)}`}>
                        {feature.status}
                      </span>
                      <div className="flex-1 bg-success-200 rounded-full h-2">
                        <div 
                          className="bg-success-600 h-2 rounded-full"
                          style={{ width: `${feature.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-success-900">{feature.progress}%</span>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <h6 className="font-medium text-success-900 mb-1">Key Benefits</h6>
                        <ul className="space-y-1">
                          {feature.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-success-700">
                              <CheckCircle className="w-3 h-3 text-success-600 mt-0.5 flex-shrink-0" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h6 className="font-medium text-success-900 mb-1">Supported Platforms</h6>
                        <div className="flex flex-wrap gap-2">
                          {feature.platforms.map((platform, idx) => (
                            <span key={idx} className="px-2 py-1 bg-success-100 rounded-full text-xs font-medium text-success-700">
                              {platform}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Voice Interface */}
            <div className="content-card">
              <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
                <Headphones className="w-5 h-5 text-warning-600" />
                Voice Interface
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {voiceFeatures.map((feature, index) => (
                  <div key={index} className="p-4 bg-warning-50 rounded-lg">
                    <h5 className="font-medium text-warning-900 mb-2">{feature.title}</h5>
                    <p className="text-sm text-warning-700 mb-3">{feature.description}</p>
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(feature.status)}`}>
                        {feature.status}
                      </span>
                      <div className="flex-1 bg-warning-200 rounded-full h-2">
                        <div 
                          className="bg-warning-600 h-2 rounded-full"
                          style={{ width: `${feature.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-warning-900">{feature.progress}%</span>
                    </div>
                    <div>
                      <h6 className="font-medium text-warning-900 mb-1">Capabilities</h6>
                      <div className="flex flex-wrap gap-2">
                        {feature.capabilities.map((capability, idx) => (
                          <span key={idx} className="px-2 py-1 bg-warning-100 rounded-full text-xs font-medium text-warning-700">
                            {capability}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Metrics */}
      {activeTab === 'success-metrics' && (
        <div className="space-y-6">
          {/* KPI Overview */}
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-primary-600" />
              Key Performance Indicators
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {successMetrics.kpis.map((kpi) => (
                <div key={kpi.id} className="kpi-card">
                  <div className="flex items-center justify-between mb-2">
                    <div className="kpi-label">{kpi.title}</div>
                    {getStatusIcon(kpi.status)}
                  </div>
                  <div className="kpi-value text-2xl">{kpi.value.toLocaleString()}</div>
                  <div className="text-sm text-secondary-600 mb-1">{kpi.unit}</div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm ${getTrendColor(kpi.trend)}`}>
                        {kpi.trend === 'up' ? '↑' : '↓'}
                      </span>
                      <span className={`text-sm font-medium ${getTrendColor(kpi.trend)}`}>
                        {kpi.change > 0 ? '+' : ''}{kpi.change}%
                      </span>
                    </div>
                    <div className="text-xs text-secondary-500">
                      Target: {kpi.target.toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* User Engagement Chart */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="content-card">
              <h5 className="font-semibold text-secondary-900 mb-4">User Engagement Trends</h5>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={[
                  { month: 'Jan', users: 45000, sessions: 6.2 },
                  { month: 'Feb', users: 52000, sessions: 6.8 },
                  { month: 'Mar', users: 61000, sessions: 7.4 },
                  { month: 'Apr', users: 73000, sessions: 8.1 },
                  { month: 'May', users: 85420, sessions: 8.4 },
                  { month: 'Jun', users: 92000, sessions: 8.7 }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="users" 
                    stroke="#3b82f6" 
                    fill="#3b82f6" 
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="content-card">
              <h5 className="font-semibold text-secondary-900 mb-4">Data Accuracy Metrics</h5>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={[
                  { month: 'Jan', accuracy: 89.2, prediction: 82.1 },
                  { month: 'Feb', accuracy: 90.5, prediction: 84.3 },
                  { month: 'Mar', accuracy: 91.8, prediction: 85.7 },
                  { month: 'Apr', accuracy: 92.9, prediction: 86.9 },
                  { month: 'May', accuracy: 94.2, prediction: 87.6 },
                  { month: 'Jun', accuracy: 95.1, prediction: 89.2 }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={2} />
                  <Line type="monotone" dataKey="prediction" stroke="#f59e0b" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Customer Satisfaction */}
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-success-600" />
              Customer Satisfaction
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="kpi-card">
                <div className="kpi-label">Net Promoter Score</div>
                <div className="kpi-value text-2xl text-success-600">{successMetrics.customerSatisfaction.nps}</div>
                <div className="text-sm text-success-600">+{successMetrics.customerSatisfaction.change}% vs last quarter</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Retention Rate</div>
                <div className="kpi-value text-2xl text-primary-600">{successMetrics.customerSatisfaction.retention}%</div>
                <div className="text-sm text-primary-600">Annual retention</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Satisfaction Score</div>
                <div className="kpi-value text-2xl text-warning-600">{successMetrics.customerSatisfaction.satisfaction}/5</div>
                <div className="text-sm text-warning-600">Average rating</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Support Rating</div>
                <div className="kpi-value text-2xl text-accent-600">{successMetrics.customerSatisfaction.supportRating}/5</div>
                <div className="text-sm text-accent-600">Customer support</div>
              </div>
            </div>
          </div>

          {/* Revenue Growth */}
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-danger-600" />
              Revenue Growth
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="kpi-card">
                <div className="kpi-label">Total Revenue</div>
                <div className="kpi-value text-2xl">${(successMetrics.revenueGrowth.totalRevenue / 1000000).toFixed(1)}M</div>
                <div className="text-sm text-success-600">+{successMetrics.revenueGrowth.monthlyGrowth}% monthly growth</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Subscription Revenue</div>
                <div className="kpi-value text-2xl">${(successMetrics.revenueGrowth.subscriptionRevenue / 1000000).toFixed(1)}M</div>
                <div className="text-sm text-primary-600">Recurring revenue</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Enterprise Deals</div>
                <div className="kpi-value text-2xl">{successMetrics.revenueGrowth.enterpriseDeals}</div>
                <div className="text-sm text-accent-600">Enterprise customers</div>
              </div>
            </div>

            {/* Revenue Projections */}
            <div className="mt-6">
              <h5 className="font-medium text-secondary-900 mb-3">Revenue Projections</h5>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={[
                  { period: 'Current', revenue: successMetrics.revenueGrowth.totalRevenue / 1000000 },
                  { period: '3 Months', revenue: successMetrics.revenueGrowth.projections['3months'] / 1000000 },
                  { period: '6 Months', revenue: successMetrics.revenueGrowth.projections['6months'] / 1000000 },
                  { period: '12 Months', revenue: successMetrics.revenueGrowth.projections['12months'] / 1000000 }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="period" tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InnovationLab;
