import React, { useState, useEffect } from 'react';
import { TrendingUp, FileText, Lightbulb, Users, BarChart3, Globe, Activity, AlertTriangle, CheckCircle, Download, Share2, Calendar, Eye, Filter, Search, Target, Zap } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart as RechartsPieChart, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { layoffService } from '../services/layoffService';

const IndustryInsights = ({ companyData }) => {
  const [activeTab, setActiveTab] = useState('sector-reports');
  const [selectedIndustry, setSelectedIndustry] = useState('technology');
  const [timeframe, setTimeframe] = useState('6months');
  const [searchQuery, setSearchQuery] = useState('');

  const getRiskColor = (score) => {
    if (score >= 70) return 'text-danger-600';
    if (score >= 50) return 'text-warning-600';
    if (score >= 30) return 'text-success-600';
    return 'text-secondary-600';
  };

  // Mock sector reports data
  const generateSectorReports = () => {
    return [
      {
        id: 1,
        industry: 'Technology',
        overallHealth: 'moderate',
        riskScore: 52,
        trend: 'increasing',
        companies: 156,
        totalLayoffs: 45000,
        avgRiskScore: 48,
        keyMetrics: {
          marketVolatility: 68,
          hiringTrends: 42,
          innovationIndex: 89,
          regulatoryRisk: 35,
          competitionLevel: 78
        },
        topRisks: [
          'AI automation disrupting traditional roles',
          'Supply chain constraints affecting production',
          'Talent shortage in specialized areas',
          'Increased regulatory scrutiny'
        ],
        opportunities: [
          'Cloud computing growth continues',
          'AI/ML demand increasing',
          'Cybersecurity spending rising',
          'Remote work tools adoption'
        ],
        outlook: 'The technology sector faces moderate risk due to economic uncertainty but continues to show strong innovation and growth potential.',
        recommendations: [
          'Focus on AI and automation capabilities',
          'Invest in talent development and retention',
          'Diversify revenue streams',
          'Monitor regulatory changes closely'
        ]
      },
      {
        id: 2,
        industry: 'Healthcare',
        overallHealth: 'stable',
        riskScore: 38,
        trend: 'stable',
        companies: 234,
        totalLayoffs: 12000,
        avgRiskScore: 35,
        keyMetrics: {
          marketVolatility: 42,
          hiringTrends: 58,
          innovationIndex: 76,
          regulatoryRisk: 68,
          competitionLevel: 52
        },
        topRisks: [
          'Healthcare policy changes',
          'Supply chain vulnerabilities',
          'Rising operational costs',
          'Staffing shortages'
        ],
        opportunities: [
          'Telemedicine expansion',
          'Aging population driving demand',
          'Preventive care focus',
          'Digital health adoption'
        ],
        outlook: 'Healthcare remains relatively stable with consistent demand, though regulatory and cost pressures continue to challenge the industry.',
        recommendations: [
          'Invest in digital health platforms',
          'Focus on preventive care services',
          'Optimize supply chain resilience',
          'Monitor policy changes proactively'
        ]
      },
      {
        id: 3,
        industry: 'Finance',
        overallHealth: 'cautious',
        riskScore: 45,
        trend: 'decreasing',
        companies: 189,
        totalLayoffs: 28000,
        avgRiskScore: 42,
        keyMetrics: {
          marketVolatility: 72,
          hiringTrends: 35,
          innovationIndex: 68,
          regulatoryRisk: 85,
          competitionLevel: 88
        },
        topRisks: [
          'Regulatory compliance costs',
          'Fintech disruption',
          'Cybersecurity threats',
          'Economic uncertainty'
        ],
        opportunities: [
          'Digital transformation',
          'Blockchain adoption',
          'ESG investing growth',
          'Cross-border expansion'
        ],
        outlook: 'The finance sector faces significant regulatory and competitive pressures but benefits from digital transformation and new market opportunities.',
        recommendations: [
          'Accelerate digital transformation',
          'Strengthen cybersecurity measures',
          'Focus on compliance automation',
          'Explore blockchain applications'
        ]
      },
      {
        id: 4,
        industry: 'Retail',
        overallHealth: 'recovering',
        riskScore: 58,
        trend: 'improving',
        companies: 267,
        totalLayoffs: 38000,
        avgRiskScore: 55,
        keyMetrics: {
          marketVolatility: 78,
          hiringTrends: 45,
          innovationIndex: 62,
          regulatoryRisk: 38,
          competitionLevel: 92
        },
        topRisks: [
          'E-commerce competition',
          'Supply chain disruptions',
          'Changing consumer behavior',
          'Inflation pressure'
        ],
        opportunities: [
          'Omnichannel integration',
          'Personalized experiences',
          'Sustainability focus',
          'Direct-to-consumer models'
        ],
        outlook: 'Retail is recovering from pandemic disruptions but faces ongoing challenges from e-commerce competition and supply chain issues.',
        recommendations: [
          'Invest in omnichannel capabilities',
          'Enhance customer experience',
          'Optimize supply chain resilience',
          'Focus on digital transformation'
        ]
      },
      {
        id: 5,
        industry: 'Manufacturing',
        overallHealth: 'mixed',
        riskScore: 48,
        trend: 'stable',
        companies: 198,
        totalLayoffs: 22000,
        avgRiskScore: 46,
        keyMetrics: {
          marketVolatility: 62,
          hiringTrends: 38,
          innovationIndex: 71,
          regulatoryRisk: 45,
          competitionLevel: 76
        },
        topRisks: [
          'Supply chain disruptions',
          'Automation displacement',
          'Trade uncertainties',
          'Environmental regulations'
        ],
        opportunities: [
          'Industry 4.0 adoption',
          'Sustainable manufacturing',
          'Reshoring trends',
          'Smart factory implementation'
        ],
        outlook: 'Manufacturing shows mixed signals with automation opportunities balanced against supply chain and regulatory challenges.',
        recommendations: [
          'Invest in automation and Industry 4.0',
          'Diversify supply chain sources',
          'Focus on sustainability initiatives',
          'Upskill workforce for new technologies'
        ]
      }
    ];
  };

  // Mock trend identification data
  const generateTrendData = () => {
    return [
      {
        id: 1,
        trend: 'AI-Driven Workforce Transformation',
        category: 'technology',
        impact: 'high',
        timeline: 'immediate',
        description: 'AI and automation are fundamentally changing workforce requirements across all industries',
        affectedIndustries: ['Technology', 'Finance', 'Healthcare', 'Manufacturing'],
        riskLevel: 65,
        opportunityLevel: 78,
        indicators: [
          'AI adoption rate increasing 45% YoY',
          'Automation investment up 120%',
          'Skills gap widening in key areas',
          'Job displacement in routine roles'
        ],
        recommendations: [
          'Invest in AI skills training',
          'Focus on human-AI collaboration',
          'Redesign job roles for augmentation',
          'Create transition programs'
        ]
      },
      {
        id: 2,
        trend: 'Remote Work Infrastructure',
        category: 'workplace',
        impact: 'medium',
        timeline: 'ongoing',
        description: 'Permanent shift to hybrid work models requires significant infrastructure and cultural changes',
        affectedIndustries: ['Technology', 'Finance', 'Professional Services'],
        riskLevel: 35,
        opportunityLevel: 62,
        indicators: [
          '60% of companies adopting hybrid models',
          'Commercial real estate demand down 25%',
          'Remote work tools spending up 180%',
          'Employee productivity metrics changing'
        ],
        recommendations: [
          'Invest in collaboration platforms',
          'Redesign office space strategy',
          'Focus on employee experience',
          'Implement performance measurement changes'
        ]
      },
      {
        id: 3,
        trend: 'Supply Chain Diversification',
        category: 'operations',
        impact: 'high',
        timeline: 'medium-term',
        description: 'Companies are diversifying supply chains to reduce dependency on single sources',
        affectedIndustries: ['Manufacturing', 'Retail', 'Technology', 'Healthcare'],
        riskLevel: 58,
        opportunityLevel: 71,
        indicators: [
          'Near-shoring increasing 35%',
          'Supplier diversification up 45%',
          'Inventory levels rising 25%',
          'Cost pressures increasing'
        ],
        recommendations: [
          'Develop multi-source strategies',
          'Invest in supply chain visibility',
          'Build strategic reserves',
          'Focus on supplier relationships'
        ]
      },
      {
        id: 4,
        trend: 'Sustainability-Driven Restructuring',
        category: 'environmental',
        impact: 'medium',
        timeline: 'long-term',
        description: 'ESG requirements are driving organizational restructuring and operational changes',
        affectedIndustries: ['Energy', 'Manufacturing', 'Transportation', 'Finance'],
        riskLevel: 42,
        opportunityLevel: 68,
        indicators: [
          'ESG investment up 200%',
          'Green job creation accelerating',
          'Regulatory compliance costs rising',
          'Consumer preferences shifting'
        ],
        recommendations: [
          'Integrate ESG into core strategy',
          'Invest in sustainable technologies',
          'Develop green skills training',
          'Create sustainability reporting'
        ]
      }
    ];
  };

  // Mock best practices data
  const generateBestPractices = () => {
    return [
      {
        id: 1,
        practice: 'Predictive Workforce Planning',
        category: 'strategic',
        industry: 'Technology',
        description: 'Use data analytics to predict future workforce needs and plan accordingly',
        implementation: 'Advanced',
        effectiveness: 92,
        caseStudy: 'Microsoft reduced unexpected layoffs by 40% through predictive planning',
        steps: [
          'Analyze historical workforce patterns',
          'Identify skill gaps and future needs',
          'Develop talent pipelines',
          'Create flexible workforce models'
        ],
        resources: [
          'HR analytics platforms',
          'Skills assessment tools',
          'Labor market data',
          'Internal mobility programs'
        ]
      },
      {
        id: 2,
        practice: 'Gradual Automation Integration',
        category: 'operational',
        industry: 'Manufacturing',
        description: 'Implement automation gradually with workforce transition programs',
        implementation: 'Moderate',
        effectiveness: 85,
        caseStudy: 'Toyota achieved 30% productivity increase with zero layoffs through gradual automation',
        steps: [
          'Identify automation opportunities',
          'Assess workforce impact',
          'Create transition programs',
          'Implement in phases'
        ],
        resources: [
          'Process analysis tools',
          'Automation assessment frameworks',
          'Training programs',
          'Change management expertise'
        ]
      },
      {
        id: 3,
        practice: 'Cross-Functional Skill Development',
        category: 'talent',
        industry: 'Finance',
        description: 'Develop multi-skilled employees who can adapt to changing needs',
        implementation: 'Moderate',
        effectiveness: 78,
        caseStudy: 'JPMorgan reduced layoff needs by 25% through cross-training programs',
        steps: [
          'Identify transferable skills',
          'Create competency frameworks',
          'Implement rotation programs',
          'Provide continuous learning'
        ],
        resources: [
          'Skills assessment tools',
          'Learning management systems',
          'Mentorship programs',
          'Career development frameworks'
        ]
      },
      {
        id: 4,
        practice: 'Flexible Workforce Models',
        category: 'operational',
        industry: 'Professional Services',
        description: 'Use flexible staffing models to adapt to demand fluctuations',
        implementation: 'Advanced',
        effectiveness: 88,
        caseStudy: 'Accenture reduced workforce rigidity by 35% with flexible models',
        steps: [
          'Analyze demand patterns',
          'Develop flexible contracts',
          'Build talent pools',
          'Create rapid deployment systems'
        ],
        resources: [
          'Workforce management platforms',
          'Contract management systems',
          'Talent marketplace tools',
          'Project management frameworks'
        ]
      }
    ];
  };

  // Mock expert commentary data
  const generateExpertCommentary = () => {
    return [
      {
        id: 1,
        expert: 'Dr. Sarah Chen',
        title: 'Chief Economist, Global Insights Group',
        expertise: 'Labor Market Analysis',
        publication: '2024-03-26',
        topic: 'Technology Sector Outlook',
        sentiment: 'cautiously_optimistic',
        keyPoints: [
          'Tech sector showing resilience despite economic headwinds',
          'AI transformation creating both challenges and opportunities',
          'Talent shortage remains critical constraint',
          'Innovation continues to drive long-term growth'
        ],
        quote: 'The technology industry is at a pivotal moment. While economic pressures are real, the fundamental demand for digital transformation and AI capabilities continues to drive growth. Companies that invest in talent and innovation will emerge stronger.',
        predictions: [
          'Tech unemployment to stabilize by Q3 2024',
          'AI-related hiring to increase 40% YoY',
          'Traditional tech roles to decline 15% annually',
          'New tech job categories to emerge'
        ],
        credibility: 92
      },
      {
        id: 2,
        expert: 'Michael Rodriguez',
        title: 'Senior Risk Analyst, Business Intelligence Partners',
        expertise: 'Risk Management',
        publication: '2024-03-25',
        topic: 'Supply Chain Risk Assessment',
        sentiment: 'concerned',
        keyPoints: [
          'Supply chain vulnerabilities persist across industries',
          'Geopolitical tensions creating new risk factors',
          'Diversification strategies showing mixed results',
          'Technology adoption in supply chain accelerating'
        ],
        quote: 'Supply chain risk remains the most significant operational challenge for businesses. While diversification strategies are helping, companies need to invest heavily in visibility and resilience. The next 12-18 months will be critical for supply chain transformation.',
        predictions: [
          'Supply chain disruptions to decrease 25% by 2025',
          'AI-driven supply chain optimization to become standard',
          'Near-shoring to increase 40% in key sectors',
          'Supply chain resilience to become competitive advantage'
        ],
        credibility: 88
      },
      {
        id: 3,
        expert: 'Jennifer Park',
        title: 'Workforce Strategist, Future of Work Institute',
        expertise: 'Workforce Transformation',
        publication: '2024-03-24',
        topic: 'Future of Work Trends',
        sentiment: 'optimistic',
        keyPoints: [
          'Remote work becoming permanent fixture',
          'Skills gap widening in key areas',
          'Lifelong learning becoming essential',
          'Human-AI collaboration models emerging'
        ],
        quote: 'The future of work is not about humans vs machines, but humans with machines. Companies that embrace this collaborative approach and invest in continuous learning will thrive. The key is to focus on uniquely human skills while leveraging AI for routine tasks.',
        predictions: [
          'Hybrid work models to stabilize at 60/40 split',
          'Reskilling spending to increase 200% by 2025',
          'AI-augmented roles to become mainstream',
          'Traditional career paths to transform significantly'
        ],
        credibility: 95
      },
      {
        id: 4,
        expert: 'Robert Thompson',
        title: 'Industry Analyst, Market Research Associates',
        expertise: 'Industry Analysis',
        publication: '2024-03-23',
        topic: 'Manufacturing Renaissance',
        sentiment: 'optimistic',
        keyPoints: [
          'Manufacturing experiencing renaissance',
          'Industry 4.0 adoption accelerating',
          'Sustainability driving innovation',
          'Reshoring trends gaining momentum'
        ],
        quote: 'Manufacturing is undergoing a remarkable transformation driven by technology and sustainability. The combination of automation, AI, and green initiatives is creating new opportunities for growth and innovation. Companies that embrace these changes will see significant competitive advantages.',
        predictions: [
          'Smart factory adoption to reach 60% by 2026',
          'Manufacturing employment to stabilize by 2025',
          'Green manufacturing to become competitive advantage',
          'Industrial IoT market to grow 25% annually'
        ],
        credibility: 89
      }
    ];
  };

  const [sectorReports, setSectorReports] = useState(generateSectorReports());
  const [trendData, setTrendData] = useState(generateTrendData());
  const [bestPractices, setBestPractices] = useState(generateBestPractices());
  const [expertCommentary, setExpertCommentary] = useState(generateExpertCommentary());

  const getHealthColor = (health) => {
    switch (health) {
      case 'excellent': return 'text-success-600 bg-success-50';
      case 'good': return 'text-primary-600 bg-primary-50';
      case 'stable': return 'text-secondary-600 bg-secondary-50';
      case 'moderate': return 'text-warning-600 bg-warning-50';
      case 'cautious': return 'text-warning-600 bg-warning-50';
      case 'concerned': return 'text-danger-600 bg-danger-50';
      case 'recovering': return 'text-primary-600 bg-primary-50';
      case 'mixed': return 'text-secondary-600 bg-secondary-50';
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

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'optimistic': return 'text-success-600 bg-success-50';
      case 'cautiously_optimistic': return 'text-primary-600 bg-primary-50';
      case 'neutral': return 'text-secondary-600 bg-secondary-50';
      case 'concerned': return 'text-warning-600 bg-warning-50';
      case 'pessimistic': return 'text-danger-600 bg-danger-50';
      default: return 'text-secondary-600 bg-secondary-50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-primary-600" />
          Industry Insights
        </h3>
        <div className="text-sm text-secondary-600">
          Sector analysis and expert perspectives
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-secondary-100 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('sector-reports')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'sector-reports' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <FileText className="w-4 h-4 inline mr-2" />
          Sector Reports
        </button>
        <button
          onClick={() => setActiveTab('trend-identification')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'trend-identification' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Target className="w-4 h-4 inline mr-2" />
          Trend Identification
        </button>
        <button
          onClick={() => setActiveTab('best-practices')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'best-practices' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Zap className="w-4 h-4 inline mr-2" />
          Best Practices
        </button>
        <button
          onClick={() => setActiveTab('expert-commentary')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'expert-commentary' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Users className="w-4 h-4 inline mr-2" />
          Expert Commentary
        </button>
      </div>

      {/* Sector Reports */}
      {activeTab === 'sector-reports' && (
        <div className="space-y-6">
          {/* Industry Selector */}
          <div className="content-card">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-secondary-900 flex items-center gap-2">
                <Globe className="w-4 h-4" />
                Industry-Wide Risk Analysis
              </h4>
              <select
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
              >
                <option value="technology">Technology</option>
                <option value="healthcare">Healthcare</option>
                <option value="finance">Finance</option>
                <option value="retail">Retail</option>
                <option value="manufacturing">Manufacturing</option>
              </select>
            </div>

            {/* Industry Overview */}
            {sectorReports
              .filter(report => report.industry.toLowerCase() === selectedIndustry.toLowerCase())
              .map((report) => (
                <div key={report.id} className="space-y-6">
                  {/* Industry Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <h5 className="text-xl font-semibold text-secondary-900">{report.industry} Sector</h5>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getHealthColor(report.overallHealth)}`}>
                        {report.overallHealth.charAt(0).toUpperCase() + report.overallHealth.slice(1)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-secondary-600">Risk Score:</span>
                      <span className={`text-lg font-bold ${getRiskColor(report.riskScore)}`}>
                        {report.riskScore}
                      </span>
                      <span className={`text-sm ${report.trend === 'increasing' ? 'text-danger-600' : report.trend === 'decreasing' ? 'text-success-600' : 'text-secondary-600'}`}>
                        {report.trend === 'increasing' ? '↑' : report.trend === 'decreasing' ? '↓' : '→'}
                      </span>
                    </div>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Object.entries(report.keyMetrics).map(([key, value]) => (
                      <div key={key} className="p-4 bg-secondary-50 rounded-lg">
                        <div className="text-sm text-secondary-600 capitalize mb-1">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-secondary-200 rounded-full h-2">
                            <div 
                              className="bg-primary-600 h-2 rounded-full"
                              style={{ width: `${value}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-secondary-900">{value}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Summary Statistics */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="kpi-card">
                      <div className="kpi-label">Companies Tracked</div>
                      <div className="kpi-value text-2xl">{report.companies}</div>
                    </div>
                    <div className="kpi-card">
                      <div className="kpi-label">Total Layoffs</div>
                      <div className="kpi-value text-2xl text-danger-600">{report.totalLayoffs.toLocaleString()}</div>
                    </div>
                    <div className="kpi-card">
                      <div className="kpi-label">Average Risk</div>
                      <div className="kpi-value text-2xl">{report.avgRiskScore}</div>
                    </div>
                    <div className="kpi-card">
                      <div className="kpi-label">Trend Direction</div>
                      <div className="kpi-value text-2xl capitalize">{report.trend}</div>
                    </div>
                  </div>

                  {/* Risks and Opportunities */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h6 className="font-semibold text-secondary-900 mb-3 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-danger-600" />
                        Top Risks
                      </h6>
                      <ul className="space-y-2">
                        {report.topRisks.map((risk, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-secondary-600">
                            <span className="text-danger-600 mt-0.5">•</span>
                            <span>{risk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h6 className="font-semibold text-secondary-900 mb-3 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-success-600" />
                        Opportunities
                      </h6>
                      <ul className="space-y-2">
                        {report.opportunities.map((opportunity, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-secondary-600">
                            <span className="text-success-600 mt-0.5">•</span>
                            <span>{opportunity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Outlook and Recommendations */}
                  <div className="space-y-4">
                    <div className="p-4 bg-primary-50 rounded-lg">
                      <h6 className="font-semibold text-primary-900 mb-2">Industry Outlook</h6>
                      <p className="text-sm text-primary-700">{report.outlook}</p>
                    </div>
                    <div className="p-4 bg-secondary-50 rounded-lg">
                      <h6 className="font-semibold text-secondary-900 mb-2">Strategic Recommendations</h6>
                      <ul className="space-y-1">
                        {report.recommendations.map((rec, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-secondary-600">
                            <span className="text-primary-600 mt-0.5">•</span>
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Trend Identification */}
      {activeTab === 'trend-identification' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Target className="w-4 h-4" />
              Emerging Risk Patterns
            </h4>

            {/* Trend Filters */}
            <div className="flex items-center gap-4 mb-6">
              <select
                value="all"
                className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
              >
                <option value="all">All Categories</option>
                <option value="technology">Technology</option>
                <option value="workplace">Workplace</option>
                <option value="operations">Operations</option>
                <option value="environmental">Environmental</option>
              </select>
              <select
                value="all"
                className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
              >
                <option value="all">All Impacts</option>
                <option value="high">High Impact</option>
                <option value="medium">Medium Impact</option>
                <option value="low">Low Impact</option>
              </select>
              <select
                value="all"
                className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
              >
                <option value="all">All Timelines</option>
                <option value="immediate">Immediate</option>
                <option value="short-term">Short-term</option>
                <option value="medium-term">Medium-term</option>
                <option value="long-term">Long-term</option>
              </select>
            </div>

            {/* Trend Cards */}
            <div className="space-y-4">
              {trendData.map((trend) => (
                <div key={trend.id} className="p-6 bg-white border border-secondary-200 rounded-lg hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h5 className="font-semibold text-secondary-900 mb-2">{trend.trend}</h5>
                      <p className="text-sm text-secondary-600 mb-3">{trend.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="px-2 py-1 bg-secondary-100 rounded-full text-xs font-medium text-secondary-700">
                          {trend.category}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(trend.impact)}`}>
                          {trend.impact} impact
                        </span>
                        <span className="px-2 py-1 bg-secondary-100 rounded-full text-xs font-medium text-secondary-700">
                          {trend.timeline}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Risk/Opportunity Assessment */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="p-4 bg-danger-50 rounded-lg">
                      <h6 className="font-medium text-danger-900 mb-2">Risk Assessment</h6>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-danger-700">Risk Level:</span>
                        <span className="text-lg font-bold text-danger-600">{trend.riskLevel}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-danger-700">Opportunity:</span>
                        <span className="text-lg font-bold text-success-600">{trend.opportunityLevel}%</span>
                      </div>
                    </div>
                    <div className="p-4 bg-success-50 rounded-lg">
                      <h6 className="font-medium text-success-900 mb-2">Affected Industries</h6>
                      <div className="flex flex-wrap gap-2">
                        {trend.affectedIndustries.map((industry, index) => (
                          <span key={index} className="px-2 py-1 bg-success-100 rounded-full text-xs font-medium text-success-700">
                            {industry}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Key Indicators */}
                  <div className="mb-4">
                    <h6 className="font-medium text-secondary-900 mb-2">Key Indicators</h6>
                    <ul className="space-y-1">
                      {trend.indicators.map((indicator, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-secondary-600">
                          <span className="text-primary-600 mt-0.5">•</span>
                          <span>{indicator}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Recommendations */}
                  <div className="p-4 bg-primary-50 rounded-lg">
                    <h6 className="font-medium text-primary-900 mb-2">Strategic Recommendations</h6>
                    <ul className="space-y-1">
                      {trend.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-primary-700">
                          <span className="text-primary-600 mt-0.5">•</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Best Practices */}
      {activeTab === 'best-practices' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Risk Mitigation Strategies
            </h4>

            {/* Best Practices Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {bestPractices.map((practice) => (
                <div key={practice.id} className="p-6 bg-white border border-secondary-200 rounded-lg hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h5 className="font-semibold text-secondary-900 mb-2">{practice.practice}</h5>
                      <p className="text-sm text-secondary-600 mb-3">{practice.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="px-2 py-1 bg-secondary-100 rounded-full text-xs font-medium text-secondary-700">
                          {practice.industry}
                        </span>
                        <span className="px-2 py-1 bg-secondary-100 rounded-full text-xs font-medium text-secondary-700">
                          {practice.category}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          practice.implementation === 'Advanced' ? 'bg-danger-100 text-danger-700' :
                          practice.implementation === 'Moderate' ? 'bg-warning-100 text-warning-700' :
                          'bg-success-100 text-success-700'
                        }`}>
                          {practice.implementation}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-secondary-600">Effectiveness</div>
                      <div className="text-2xl font-bold text-success-600">{practice.effectiveness}%</div>
                    </div>
                  </div>

                  {/* Case Study */}
                  <div className="p-4 bg-secondary-50 rounded-lg mb-4">
                    <h6 className="font-medium text-secondary-900 mb-2">Success Story</h6>
                    <p className="text-sm text-secondary-600 italic">"{practice.caseStudy}"</p>
                  </div>

                  {/* Implementation Steps */}
                  <div className="mb-4">
                    <h6 className="font-medium text-secondary-900 mb-2">Implementation Steps</h6>
                    <div className="space-y-2">
                      {practice.steps.map((step, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center text-xs font-medium text-primary-600">
                            {index + 1}
                          </div>
                          <p className="text-sm text-secondary-600">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Required Resources */}
                  <div className="p-4 bg-primary-50 rounded-lg">
                    <h6 className="font-medium text-primary-900 mb-2">Required Resources</h6>
                    <div className="flex flex-wrap gap-2">
                      {practice.resources.map((resource, index) => (
                        <span key={index} className="px-2 py-1 bg-primary-100 rounded-full text-xs font-medium text-primary-700">
                          {resource}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Expert Commentary */}
      {activeTab === 'expert-commentary' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Users className="w-4 h-4" />
              Industry Analyst Insights
            </h4>

            {/* Expert Commentary Cards */}
            <div className="space-y-6">
              {expertCommentary.map((expert) => (
                <div key={expert.id} className="p-6 bg-white border border-secondary-200 rounded-lg hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-600 font-bold text-lg">
                          {expert.name ? expert.name.split(' ').map(n => n[0]).join('') : '?'}
                        </span>
                      </div>
                      <div>
                        <h5 className="font-semibold text-secondary-900">{expert.name || 'Unknown Expert'}</h5>
                        <p className="text-sm text-secondary-600">{expert.title || 'Industry Analyst'}</p>
                        <p className="text-xs text-secondary-500">{expert.expertise || 'Risk Analysis'}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-secondary-600">Credibility</div>
                      <div className="text-lg font-bold text-primary-600">{expert.credibility || 0}%</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-secondary-600 mb-4">
                    <span>Published: {expert.publication}</span>
                    <span>•</span>
                    <span>Topic: {expert.topic}</span>
                    <span>•</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSentimentColor(expert.sentiment)}`}>
                      {expert.sentiment.replace('_', ' ').charAt(0).toUpperCase() + expert.sentiment.replace('_', ' ').slice(1)}
                    </span>
                  </div>

                  {/* Expert Quote */}
                  <div className="p-4 bg-secondary-50 rounded-lg mb-4">
                    <p className="text-sm text-secondary-600 italic">"{expert.quote}"</p>
                  </div>

                  {/* Key Points */}
                  <div className="mb-4">
                    <h6 className="font-medium text-secondary-900 mb-2">Key Points</h6>
                    <ul className="space-y-1">
                      {expert.keyPoints.map((point, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-secondary-600">
                          <span className="text-primary-600 mt-0.5">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Predictions */}
                  <div className="p-4 bg-primary-50 rounded-lg">
                    <h6 className="font-medium text-primary-900 mb-2">Predictions</h6>
                    <ul className="space-y-1">
                      {expert.predictions.map((prediction, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-primary-700">
                          <span className="text-primary-600 mt-0.5">•</span>
                          <span>{prediction}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IndustryInsights;
