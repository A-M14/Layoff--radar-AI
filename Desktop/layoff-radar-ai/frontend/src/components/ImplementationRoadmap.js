import React, { useState, useEffect } from 'react';
import { Rocket, Clock, CheckCircle, AlertCircle, Zap, TrendingUp, Users, Lock, Globe, BarChart3, Bell, Eye, Smartphone, Code, Brain, Search, Shield, Target, Calendar, Download, Share2, Award } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart as RechartsPieChart, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const ImplementationRoadmap = ({ companyData }) => {
  const [activePhase, setActivePhase] = useState('phase1');
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [implementationStatus, setImplementationStatus] = useState({
    phase1: {
      completed: ['real-time-data', 'advanced-charts', 'alert-system', 'watch-lists'],
      inProgress: [],
      pending: []
    },
    phase2: {
      completed: ['team-collaboration'],
      inProgress: ['industry-benchmarking', 'api-access'],
      pending: ['mobile-app']
    },
    phase3: {
      completed: ['market-intelligence'],
      inProgress: ['predictive-analytics', 'natural-language'],
      pending: ['enterprise-security']
    }
  });

  // Phase 1 Features
  const phase1Features = [
    {
      id: 'real-time-data',
      title: 'Real-Time Data Sources',
      description: 'Live social media sentiment and job posting analysis',
      icon: TrendingUp,
      impact: 'high',
      complexity: 'low',
      estimatedTime: '2-3 weeks',
      status: 'completed',
      progress: 100,
      benefits: [
        'Immediate market sentiment tracking',
        'Real-time job posting analysis',
        'Social media trend monitoring',
        'Live risk score updates'
      ],
      deliverables: [
        'Twitter API integration',
        'LinkedIn job posting scraper',
        'Reddit sentiment analysis',
        'Real-time dashboard updates'
      ],
      resources: [
        'API development team',
        'Data infrastructure',
        'Social media API keys',
        'Monitoring systems'
      ]
    },
    {
      id: 'advanced-charts',
      title: 'Advanced Charts',
      description: 'Enhanced data visualizations and interactive analytics',
      icon: BarChart3,
      impact: 'high',
      complexity: 'low',
      estimatedTime: '1-2 weeks',
      status: 'completed',
      progress: 100,
      benefits: [
        'Interactive data exploration',
        'Advanced risk visualization',
        'Custom chart types',
        'Export capabilities'
      ],
      deliverables: [
        '3D risk landscapes',
        'Network graphs',
        'Heat maps',
        'Custom KPI widgets'
      ],
      resources: [
        'Frontend developers',
        'Chart.js/D3.js expertise',
        'UI/UX designers',
        'Performance optimization'
      ]
    },
    {
      id: 'alert-system',
      title: 'Smart Alert System',
      description: 'Intelligent notifications with multi-channel delivery',
      icon: Bell,
      impact: 'high',
      complexity: 'medium',
      estimatedTime: '2-4 weeks',
      status: 'completed',
      progress: 100,
      benefits: [
        'Proactive risk monitoring',
        'Multi-channel notifications',
        'Custom alert rules',
        'Integration with workflows'
      ],
      deliverables: [
        'Email/SMS alerts',
        'Push notifications',
        'Alert customization',
        'Integration APIs'
      ],
      resources: [
        'Backend developers',
        'Notification services',
        'API integration',
        'Testing infrastructure'
      ]
    },
    {
      id: 'watch-lists',
      title: 'Custom Watch Lists',
      description: 'Personalized company monitoring and tracking',
      icon: Eye,
      impact: 'medium',
      complexity: 'low',
      estimatedTime: '1 week',
      status: 'completed',
      progress: 100,
      benefits: [
        'Personalized monitoring',
        'Custom risk thresholds',
        'Automated updates',
        'Historical tracking'
      ],
      deliverables: [
        'Watch list management',
        'Custom alerts',
        'Risk threshold settings',
        'Portfolio integration'
      ],
      resources: [
        'Frontend developers',
        'Database design',
        'API development',
        'User experience design'
      ]
    }
  ];

  // Phase 2 Features
  const phase2Features = [
    {
      id: 'industry-benchmarking',
      title: 'Industry Benchmarking',
      description: 'Comparative analysis against industry standards',
      icon: Target,
      impact: 'high',
      complexity: 'medium',
      estimatedTime: '3-4 weeks',
      status: 'in-progress',
      progress: 65,
      benefits: [
        'Industry comparison',
        'Performance metrics',
        'Competitive analysis',
        'Best practice identification'
      ],
      deliverables: [
        'Industry databases',
        'Benchmarking algorithms',
        'Comparative charts',
        'Industry reports'
      ],
      resources: [
        'Data analysts',
        'Industry research',
        'Algorithm development',
        'Data visualization'
      ]
    },
    {
      id: 'mobile-app',
      title: 'Mobile Applications',
      description: 'Native iOS and Android applications',
      icon: Smartphone,
      impact: 'medium',
      complexity: 'high',
      estimatedTime: '8-12 weeks',
      status: 'pending',
      progress: 0,
      benefits: [
        'Mobile access',
        'Push notifications',
        'Offline capabilities',
        'Native performance'
      ],
      deliverables: [
        'iOS app',
        'Android app',
        'Mobile API',
        'App store deployment'
      ],
      resources: [
        'Mobile developers',
        'UI/UX designers',
        'App store management',
        'Mobile testing'
      ]
    },
    {
      id: 'api-access',
      title: 'Developer API Access',
      description: 'RESTful API for third-party integrations',
      icon: Code,
      impact: 'medium',
      complexity: 'medium',
      estimatedTime: '4-6 weeks',
      status: 'in-progress',
      progress: 40,
      benefits: [
        'Third-party integration',
        'Custom applications',
        'Data access',
        'Developer ecosystem'
      ],
      deliverables: [
        'REST API',
        'Documentation',
        'SDK development',
        'Developer portal'
      ],
      resources: [
        'Backend developers',
        'API specialists',
        'Technical writers',
        'DevOps engineers'
      ]
    },
    {
      id: 'team-collaboration',
      title: 'Team Collaboration',
      description: 'Shared workspaces and team features',
      icon: Users,
      impact: 'medium',
      complexity: 'medium',
      estimatedTime: '3-5 weeks',
      status: 'completed',
      progress: 100,
      benefits: [
        'Team workspaces',
        'Shared dashboards',
        'Collaborative analysis',
        'Role-based access'
      ],
      deliverables: [
        'Team management',
        'Shared dashboards',
        'Annotation system',
        'Access control'
      ],
      resources: [
        'Full-stack developers',
        'Database architects',
        'Security specialists',
        'UX designers'
      ]
    }
  ];

  // Phase 3 Features
  const phase3Features = [
    {
      id: 'predictive-analytics',
      title: 'Predictive Analytics',
      description: 'ML-powered forecasting and risk prediction',
      icon: Brain,
      impact: 'high',
      complexity: 'high',
      estimatedTime: '6-8 weeks',
      status: 'in-progress',
      progress: 35,
      benefits: [
        'Advanced forecasting',
        'Risk prediction',
        'Trend analysis',
        'Scenario modeling'
      ],
      deliverables: [
        'ML models',
        'Prediction algorithms',
        'Forecasting tools',
        'Scenario analysis'
      ],
      resources: [
        'Data scientists',
        'ML engineers',
        'Large datasets',
        'Computing infrastructure'
      ]
    },
    {
      id: 'natural-language',
      title: 'Natural Language Queries',
      description: 'AI-powered search and analysis',
      icon: Search,
      impact: 'medium',
      complexity: 'high',
      estimatedTime: '4-6 weeks',
      status: 'in-progress',
      progress: 25,
      benefits: [
        'Conversational interface',
        'Natural search',
        'AI assistance',
        'Smart recommendations'
      ],
      deliverables: [
        'NLP engine',
        'Query processing',
        'Natural interface',
        'AI assistant'
      ],
      resources: [
        'NLP specialists',
        'AI engineers',
        'Linguistic experts',
        'Training data'
      ]
    },
    {
      id: 'enterprise-security',
      title: 'Enterprise Security',
      description: 'SSO integration and compliance features',
      icon: Lock,
      impact: 'medium',
      complexity: 'high',
      estimatedTime: '6-8 weeks',
      status: 'pending',
      progress: 0,
      benefits: [
        'SSO integration',
        'Compliance reporting',
        'Advanced security',
        'Enterprise features'
      ],
      deliverables: [
        'SSO integration',
        'Compliance tools',
        'Security audits',
        'Enterprise features'
      ],
      resources: [
        'Security engineers',
        'Compliance specialists',
        'Enterprise sales',
        'Legal support'
      ]
    },
    {
      id: 'market-intelligence',
      title: 'Market Intelligence',
      description: 'Comprehensive market and industry insights',
      icon: Globe,
      impact: 'high',
      complexity: 'high',
      estimatedTime: '5-7 weeks',
      status: 'completed',
      progress: 100,
      benefits: [
        'Market analysis',
        'Industry insights',
        'Competitive intelligence',
        'Expert commentary'
      ],
      deliverables: [
        'Market data feeds',
        'Industry reports',
        'Expert analysis',
        'Intelligence dashboards'
      ],
      resources: [
        'Market researchers',
        'Data analysts',
        'Industry experts',
        'Content specialists'
      ]
    }
  ];

  const getPhaseData = (phase) => {
    switch (phase) {
      case 'phase1': return phase1Features;
      case 'phase2': return phase2Features;
      case 'phase3': return phase3Features;
      default: return [];
    }
  };

  const getPhaseInfo = (phase) => {
    switch (phase) {
      case 'phase1':
        return {
          title: 'Phase 1: Quick Wins',
          subtitle: 'High Impact, Low Complexity',
          description: 'Rapid deployment of high-value features with quick ROI',
          estimatedTime: '4-8 weeks',
          color: 'success'
        };
      case 'phase2':
        return {
          title: 'Phase 2: Strategic Growth',
          subtitle: 'Medium Complexity',
          description: 'Build foundational capabilities for scale and integration',
          estimatedTime: '8-16 weeks',
          color: 'primary'
        };
      case 'phase3':
        return {
          title: 'Phase 3: Advanced Intelligence',
          subtitle: 'Advanced Features',
          description: 'Deploy cutting-edge AI and enterprise capabilities',
          estimatedTime: '12-20 weeks',
          color: 'accent'
        };
      default:
        return { title: '', subtitle: '', description: '', estimatedTime: '', color: 'secondary' };
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success-600 bg-success-50';
      case 'in-progress': return 'text-primary-600 bg-primary-50';
      case 'pending': return 'text-secondary-600 bg-secondary-50';
      default: return 'text-secondary-600 bg-secondary-50';
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high': return 'text-danger-600 bg-danger-50';
      case 'medium': return 'text-warning-600 bg-warning-50';
      case 'low': return 'text-success-600 bg-success-50';
      default: return 'text-secondary-600 bg-secondary-50';
    }
  };

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'high': return 'text-danger-600 bg-danger-50';
      case 'medium': return 'text-warning-600 bg-warning-50';
      case 'low': return 'text-success-600 bg-success-50';
      default: return 'text-secondary-600 bg-secondary-50';
    }
  };

  const currentPhase = getPhaseInfo(activePhase);
  const features = getPhaseData(activePhase);

  // Calculate overall progress
  const calculatePhaseProgress = (phase) => {
    const phaseFeatures = getPhaseData(phase);
    const totalProgress = phaseFeatures.reduce((sum, feature) => sum + feature.progress, 0);
    return Math.round(totalProgress / phaseFeatures.length);
  };

  // Timeline data for roadmap visualization
  const timelineData = [
    { phase: 'Phase 1', start: 'Week 1', end: 'Week 8', progress: 100 },
    { phase: 'Phase 2', start: 'Week 4', end: 'Week 16', progress: 68 },
    { phase: 'Phase 3', start: 'Week 8', end: 'Week 20', progress: 40 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <Rocket className="w-5 h-5 text-primary-600" />
          Priority Implementation Roadmap
        </h3>
        <div className="text-sm text-secondary-600">
          Strategic feature deployment plan
        </div>
      </div>

      {/* Phase Selector */}
      <div className="flex space-x-1 bg-secondary-100 rounded-lg p-1">
        <button
          onClick={() => setActivePhase('phase1')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activePhase === 'phase1' 
              ? 'bg-white text-success-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <CheckCircle className="w-4 h-4 inline mr-2" />
          Phase 1: Quick Wins
        </button>
        <button
          onClick={() => setActivePhase('phase2')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activePhase === 'phase2' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Clock className="w-4 h-4 inline mr-2" />
          Phase 2: Strategic Growth
        </button>
        <button
          onClick={() => setActivePhase('phase3')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activePhase === 'phase3' 
              ? 'bg-white text-accent-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Zap className="w-4 h-4 inline mr-2" />
          Phase 3: Advanced Intelligence
        </button>
      </div>

      {/* Phase Overview */}
      <div className="content-card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h4 className="text-xl font-semibold text-secondary-900">{currentPhase.title}</h4>
            <p className="text-sm text-secondary-600">{currentPhase.subtitle}</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-secondary-600">Overall Progress</div>
            <div className="text-2xl font-bold text-primary-600">
              {calculatePhaseProgress(activePhase)}%
            </div>
          </div>
        </div>

        <p className="text-secondary-700 mb-4">{currentPhase.description}</p>
        
        <div className="flex items-center gap-4 text-sm text-secondary-600">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>Estimated: {currentPhase.estimatedTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4" />
            <span>Features: {features.length}</span>
          </div>
        </div>
      </div>

      {/* Timeline Visualization */}
      <div className="content-card">
        <h5 className="font-semibold text-secondary-900 mb-4">Implementation Timeline</h5>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={timelineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="phase" tick={{ fill: '#6b7280', fontSize: 12 }} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
            <Tooltip />
            <Area 
              type="monotone" 
              dataKey="progress" 
              stroke="#3b82f6" 
              fill="#3b82f6" 
              fillOpacity={0.3}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature) => (
          <div 
            key={feature.id} 
            className={`content-card cursor-pointer transition-all hover:shadow-lg ${
              selectedFeature === feature.id ? 'ring-2 ring-primary-500' : ''
            }`}
            onClick={() => setSelectedFeature(selectedFeature === feature.id ? null : feature.id)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <feature.icon className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h5 className="font-semibold text-secondary-900">{feature.title}</h5>
                  <p className="text-sm text-secondary-600">{feature.description}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(feature.status)}`}>
                  {feature.status.replace('-', ' ')}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-secondary-600">Progress</span>
                <span className="font-medium text-secondary-900">{feature.progress}%</span>
              </div>
              <div className="w-full bg-secondary-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${
                    feature.status === 'completed' ? 'bg-success-500' :
                    feature.status === 'in-progress' ? 'bg-primary-500' :
                    'bg-secondary-400'
                  }`}
                  style={{ width: `${feature.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Impact and Complexity */}
            <div className="flex items-center gap-4 text-sm mb-4">
              <div className="flex items-center gap-2">
                <span className="text-secondary-600">Impact:</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(feature.impact)}`}>
                  {feature.impact}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-secondary-600">Complexity:</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getComplexityColor(feature.complexity)}`}>
                  {feature.complexity}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3 text-secondary-600" />
                <span className="text-secondary-600">{feature.estimatedTime}</span>
              </div>
            </div>

            {/* Expanded Details */}
            {selectedFeature === feature.id && (
              <div className="mt-4 pt-4 border-t border-secondary-200 space-y-4">
                {/* Benefits */}
                <div>
                  <h6 className="font-medium text-secondary-900 mb-2">Key Benefits</h6>
                  <ul className="space-y-1">
                    {feature.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-secondary-600">
                        <CheckCircle className="w-3 h-3 text-success-600 mt-0.5 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Deliverables */}
                <div>
                  <h6 className="font-medium text-secondary-900 mb-2">Key Deliverables</h6>
                  <div className="flex flex-wrap gap-2">
                    {feature.deliverables.map((deliverable, index) => (
                      <span key={index} className="px-2 py-1 bg-primary-100 rounded-full text-xs font-medium text-primary-700">
                        {deliverable}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Resources */}
                <div>
                  <h6 className="font-medium text-secondary-900 mb-2">Required Resources</h6>
                  <div className="flex flex-wrap gap-2">
                    {feature.resources.map((resource, index) => (
                      <span key={index} className="px-2 py-1 bg-secondary-100 rounded-full text-xs font-medium text-secondary-700">
                        {resource}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Implementation Summary */}
      <div className="content-card">
        <h5 className="font-semibold text-secondary-900 mb-4">Implementation Summary</h5>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-8 h-8 text-success-600" />
            </div>
            <h6 className="font-semibold text-secondary-900 mb-1">Phase 1 Complete</h6>
            <p className="text-sm text-secondary-600">All quick wins deployed and delivering value</p>
            <div className="text-2xl font-bold text-success-600 mt-2">100%</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Clock className="w-8 h-8 text-primary-600" />
            </div>
            <h6 className="font-semibold text-secondary-900 mb-1">Phase 2 In Progress</h6>
            <p className="text-sm text-secondary-600">Building strategic capabilities</p>
            <div className="text-2xl font-bold text-primary-600 mt-2">68%</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Zap className="w-8 h-8 text-accent-600" />
            </div>
            <h6 className="font-semibold text-secondary-900 mb-1">Phase 3 Advanced</h6>
            <p className="text-sm text-secondary-600">Cutting-edge AI and enterprise features</p>
            <div className="text-2xl font-bold text-accent-600 mt-2">40%</div>
          </div>
        </div>
      </div>

      {/* Action Items */}
      <div className="content-card">
        <h5 className="font-semibold text-secondary-900 mb-4">Next Steps & Priorities</h5>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-warning-50 rounded-lg">
            <AlertCircle className="w-5 h-5 text-warning-600" />
            <div className="flex-1">
              <div className="font-medium text-warning-900">Complete Mobile App Development</div>
              <div className="text-sm text-warning-700">Priority: High - Critical for user adoption</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-primary-50 rounded-lg">
            <Clock className="w-5 h-5 text-primary-600" />
            <div className="flex-1">
              <div className="font-medium text-primary-900">Finish API Documentation</div>
              <div className="text-sm text-primary-700">Priority: Medium - Enable developer ecosystem</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-accent-50 rounded-lg">
            <Brain className="w-5 h-5 text-accent-600" />
            <div className="flex-1">
              <div className="font-medium text-accent-900">Deploy ML Models</div>
              <div className="text-sm text-accent-700">Priority: High - Advanced predictive capabilities</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImplementationRoadmap;
