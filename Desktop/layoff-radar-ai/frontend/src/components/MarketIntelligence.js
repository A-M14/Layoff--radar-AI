import React, { useState, useEffect } from 'react';
import { TrendingUp, Building2, Users, Package, DollarSign, BarChart3, PieChart, Activity, Globe, ArrowUpRight, ArrowDownRight, AlertTriangle, CheckCircle, Eye, Download, Share2, Filter, Search } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { layoffService } from '../services/layoffService';

const MarketIntelligence = ({ companyData }) => {
  const [activeTab, setActiveTab] = useState('competitor-analysis');
  const [selectedIndustry, setSelectedIndustry] = useState('technology');
  const [timeframe, setTimeframe] = useState('6months');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock competitor analysis data
  const generateCompetitorData = () => {
    return [
      {
        company: 'Apple Inc.',
        marketCap: 2850000,
        revenue: 383285,
        employees: 164000,
        riskScore: 42,
        riskTrend: 'stable',
        marketShare: 15.2,
        growthRate: 8.1,
        peRatio: 28.5,
        debtToEquity: 1.73,
        roe: 147.3,
        innovationScore: 92,
        customerSatisfaction: 91
      },
      {
        company: 'Microsoft Corp.',
        marketCap: 2510000,
        revenue: 211915,
        employees: 228000,
        riskScore: 38,
        riskTrend: 'improving',
        marketShare: 13.4,
        growthRate: 12.1,
        peRatio: 32.8,
        debtToEquity: 0.47,
        roe: 39.7,
        innovationScore: 88,
        customerSatisfaction: 89
      },
      {
        company: 'Google Inc.',
        marketCap: 1980000,
        revenue: 282836,
        employees: 190711,
        riskScore: 45,
        riskTrend: 'increasing',
        marketShare: 11.8,
        growthRate: 9.8,
        peRatio: 25.4,
        debtToEquity: 0.11,
        roe: 18.6,
        innovationScore: 95,
        customerSatisfaction: 87
      },
      {
        company: 'Amazon Inc.',
        marketCap: 1580000,
        revenue: 574785,
        employees: 1529000,
        riskScore: 48,
        riskTrend: 'stable',
        marketShare: 9.6,
        growthRate: 11.9,
        peRatio: 45.2,
        debtToEquity: 0.69,
        roe: 7.8,
        innovationScore: 86,
        customerSatisfaction: 85
      },
      {
        company: 'Meta Platforms',
        marketCap: 920000,
        revenue: 134902,
        employees: 87414,
        riskScore: 62,
        riskTrend: 'decreasing',
        marketShare: 5.2,
        growthRate: -1.2,
        peRatio: 24.1,
        debtToEquity: 0.15,
        roe: 12.3,
        innovationScore: 83,
        customerSatisfaction: 78
      }
    ];
  };

  // Mock M&A impact data
  const generateMAData = () => {
    return [
      {
        id: 1,
        acquiringCompany: 'Microsoft Corp.',
        targetCompany: 'Activision Blizzard',
        dealValue: 68700,
        announcementDate: '2022-01-18',
        completionDate: '2023-10-13',
        status: 'completed',
        riskImpact: {
          preMergerRisk: 35,
          postMergerRisk: 42,
          integrationRisk: 58,
          culturalRisk: 65,
          financialRisk: 38
        },
        synergies: {
          expected: 15000,
          realized: 8200,
          timeframe: '3 years'
        },
        employeeImpact: {
          layoffs: 1900,
          newHires: 3200,
          netChange: 1300
        }
      },
      {
        id: 2,
        acquiringCompany: 'Amazon Inc.',
        targetCompany: 'MGM Studios',
        dealValue: 8450,
        announcementDate: '2021-05-26',
        completionDate: '2022-03-17',
        status: 'completed',
        riskImpact: {
          preMergerRisk: 28,
          postMergerRisk: 35,
          integrationRisk: 42,
          culturalRisk: 48,
          financialRisk: 31
        },
        synergies: {
          expected: 2500,
          realized: 1800,
          timeframe: '2 years'
        },
        employeeImpact: {
          layoffs: 800,
          newHires: 1200,
          netChange: 400
        }
      },
      {
        id: 3,
        acquiringCompany: 'Google Inc.',
        targetCompany: 'Mandiant',
        dealValue: 5400,
        announcementDate: '2022-03-08',
        completionDate: '2022-09-12',
        status: 'completed',
        riskImpact: {
          preMergerRisk: 32,
          postMergerRisk: 38,
          integrationRisk: 45,
          culturalRisk: 52,
          financialRisk: 35
        },
        synergies: {
          expected: 1200,
          realized: 900,
          timeframe: '2 years'
        },
        employeeImpact: {
          layoffs: 200,
          newHires: 800,
          netChange: 600
        }
      }
    ];
  };

  // Mock supply chain data
  const generateSupplyChainData = () => {
    return [
      {
        vendorName: 'Foxconn Technology',
        category: 'Manufacturing',
        dependencyLevel: 'critical',
        riskScore: 58,
        relationship: '10+ years',
        annualSpend: 45000,
        alternativeVendors: 2,
        geographicRisk: 'high',
        performanceScore: 82,
        complianceScore: 78
      },
      {
        vendorName: 'TSMC',
        category: 'Semiconductors',
        dependencyLevel: 'critical',
        riskScore: 42,
        relationship: '5+ years',
        annualSpend: 32000,
        alternativeVendors: 1,
        geographicRisk: 'medium',
        performanceScore: 91,
        complianceScore: 95
      },
      {
        vendorName: 'Samsung Electronics',
        category: 'Components',
        dependencyLevel: 'high',
        riskScore: 35,
        relationship: '3+ years',
        annualSpend: 28000,
        alternativeVendors: 3,
        geographicRisk: 'low',
        performanceScore: 88,
        complianceScore: 92
      },
      {
        vendorName: 'Intel Corporation',
        category: 'Processors',
        dependencyLevel: 'medium',
        riskScore: 38,
        relationship: '2+ years',
        annualSpend: 15000,
        alternativeVendors: 4,
        geographicRisk: 'low',
        performanceScore: 85,
        complianceScore: 89
      },
      {
        vendorName: 'Micron Technology',
        category: 'Memory',
        dependencyLevel: 'medium',
        riskScore: 45,
        relationship: '1+ years',
        annualSpend: 12000,
        alternativeVendors: 5,
        geographicRisk: 'medium',
        performanceScore: 79,
        complianceScore: 84
      }
    ];
  };

  // Mock customer risk data
  const generateCustomerData = () => {
    return [
      {
        customerName: 'Fortune 500 Tech Company',
        industry: 'Technology',
        contractValue: 12500,
        relationship: '8+ years',
        riskScore: 28,
        paymentHistory: 'excellent',
        dependencyLevel: 'medium',
        renewalProbability: 92,
        satisfactionScore: 94,
        growthPotential: 'high'
      },
      {
        customerName: 'Global Financial Services',
        industry: 'Finance',
        contractValue: 8900,
        relationship: '5+ years',
        riskScore: 35,
        paymentHistory: 'good',
        dependencyLevel: 'medium',
        renewalProbability: 87,
        satisfactionScore: 88,
        growthPotential: 'medium'
      },
      {
        customerName: 'Healthcare System Inc.',
        industry: 'Healthcare',
        contractValue: 6700,
        relationship: '3+ years',
        riskScore: 42,
        paymentHistory: 'good',
        dependencyLevel: 'low',
        renewalProbability: 78,
        satisfactionScore: 82,
        growthPotential: 'medium'
      },
      {
        customerName: 'Retail Chain Corporation',
        industry: 'Retail',
        contractValue: 4500,
        relationship: '2+ years',
        riskScore: 55,
        paymentHistory: 'fair',
        dependencyLevel: 'low',
        renewalProbability: 65,
        satisfactionScore: 71,
        growthPotential: 'low'
      },
      {
        customerName: 'Manufacturing Conglomerate',
        industry: 'Manufacturing',
        contractValue: 3200,
        relationship: '1+ years',
        riskScore: 48,
        paymentHistory: 'good',
        dependencyLevel: 'low',
        renewalProbability: 73,
        satisfactionScore: 79,
        growthPotential: 'medium'
      }
    ];
  };

  const [competitorData, setCompetitorData] = useState(generateCompetitorData());
  const [maData, setMAData] = useState(generateMAData());
  const [supplyChainData, setSupplyChainData] = useState(generateSupplyChainData());
  const [customerData, setCustomerData] = useState(generateCustomerData());

  const getRiskColor = (score) => {
    if (score >= 60) return 'text-danger-600 bg-danger-50';
    if (score >= 40) return 'text-warning-600 bg-warning-50';
    return 'text-success-600 bg-success-50';
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'increasing': return <ArrowUpRight className="w-4 h-4 text-danger-600" />;
      case 'decreasing': return <ArrowDownRight className="w-4 h-4 text-success-600" />;
      default: return <Activity className="w-4 h-4 text-secondary-600" />;
    }
  };

  const getDependencyColor = (level) => {
    switch (level) {
      case 'critical': return 'text-danger-600 bg-danger-50';
      case 'high': return 'text-warning-600 bg-warning-50';
      case 'medium': return 'text-primary-600 bg-primary-50';
      case 'low': return 'text-success-600 bg-success-50';
      default: return 'text-secondary-600 bg-secondary-50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary-600" />
          Market Intelligence
        </h3>
        <div className="text-sm text-secondary-600">
          Competitive landscape and business risk analysis
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-secondary-100 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('competitor-analysis')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'competitor-analysis' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Building2 className="w-4 h-4 inline mr-2" />
          Competitor Analysis
        </button>
        <button
          onClick={() => setActiveTab('ma-impact')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'ma-impact' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <TrendingUp className="w-4 h-4 inline mr-2" />
          M&A Impact
        </button>
        <button
          onClick={() => setActiveTab('supply-chain')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'supply-chain' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Package className="w-4 h-4 inline mr-2" />
          Supply Chain Analysis
        </button>
        <button
          onClick={() => setActiveTab('customer-risk')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'customer-risk' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Users className="w-4 h-4 inline mr-2" />
          Customer Risk
        </button>
      </div>

      {/* Competitor Analysis */}
      {activeTab === 'competitor-analysis' && (
        <div className="space-y-6">
          {/* Search and Filter */}
          <div className="content-card">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-secondary-900 flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                Peer Company Comparisons
              </h4>
              <div className="flex items-center gap-4">
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
                >
                  <option value="technology">Technology</option>
                  <option value="finance">Finance</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="retail">Retail</option>
                </select>
                <select
                  value={timeframe}
                  onChange={(e) => setTimeframe(e.target.value)}
                  className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
                >
                  <option value="3months">3 Months</option>
                  <option value="6months">6 Months</option>
                  <option value="1year">1 Year</option>
                  <option value="2years">2 Years</option>
                </select>
              </div>
            </div>

            <div className="relative mb-4">
              <Search className="absolute left-3 top-3 w-4 h-4 text-secondary-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search competitors..."
                className="w-full pl-10 pr-4 py-3 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            {/* Competitor Comparison Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-secondary-200">
                <thead className="bg-secondary-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Company
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Market Cap
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Risk Score
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Trend
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Growth Rate
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Innovation
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-secondary-200">
                  {competitorData.map((competitor, index) => (
                    <tr key={index} className="hover:bg-secondary-50">
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-primary-100 rounded-full">
                            <span className="text-primary-600 font-bold text-sm">
                              {competitor.company.substring(0, 2).toUpperCase()}
                            </span>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-secondary-900">
                              {competitor.company}
                            </div>
                            <div className="text-sm text-secondary-600">
                              {competitor.employees.toLocaleString()} employees
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-sm text-secondary-900">
                          ${(competitor.marketCap / 1000000).toFixed(1)}T
                        </div>
                        <div className="text-sm text-secondary-600">
                          ${competitor.revenue.toLocaleString()}M revenue
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(competitor.riskScore)}`}>
                          {competitor.riskScore}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {getTrendIcon(competitor.riskTrend)}
                          <span className="text-sm text-secondary-600 capitalize">
                            {competitor.riskTrend}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-sm text-secondary-900">
                          {competitor.growthRate}%
                        </div>
                        <div className="text-sm text-secondary-600">
                          {competitor.marketShare}% market share
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-secondary-200 rounded-full h-2">
                            <div 
                              className="bg-primary-600 h-2 rounded-full"
                              style={{ width: `${competitor.innovationScore}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-secondary-600">
                            {competitor.innovationScore}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm">
                        <div className="flex items-center gap-2">
                          <button className="p-1 hover:bg-secondary-100 rounded">
                            <Eye className="w-4 h-4 text-secondary-600" />
                          </button>
                          <button className="p-1 hover:bg-secondary-100 rounded">
                            <Download className="w-4 h-4 text-secondary-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Competitive Metrics Chart */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="content-card">
              <h5 className="font-semibold text-secondary-900 mb-4">Risk vs Growth Analysis</h5>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={competitorData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="company" tick={{ fill: '#6b7280', fontSize: 10 }} angle={-45} textAnchor="end" height={80} />
                  <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="riskScore" fill="#ef4444" name="Risk Score" />
                  <Bar dataKey="growthRate" fill="#10b981" name="Growth Rate %" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="content-card">
              <h5 className="font-semibold text-secondary-900 mb-4">Innovation & Customer Satisfaction</h5>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={competitorData.slice(0, 4)}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="company" tick={{ fill: '#6b7280', fontSize: 10 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#6b7280', fontSize: 10 }} />
                  <Radar name="Innovation" dataKey="innovationScore" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                  <Radar name="Customer Satisfaction" dataKey="customerSatisfaction" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* M&A Impact */}
      {activeTab === 'ma-impact' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Merger & Acquisition Risk Assessment
            </h4>

            {/* M&A Summary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="kpi-card">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-4 h-4 text-primary-600" />
                  <div className="kpi-label">Total Deal Value</div>
                </div>
                <div className="kpi-value text-2xl">
                  ${(maData.reduce((sum, deal) => sum + deal.dealValue, 0) / 1000).toFixed(1)}B
                </div>
              </div>
              <div className="kpi-card">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-warning-600" />
                  <div className="kpi-label">Avg Risk Increase</div>
                </div>
                <div className="kpi-value text-2xl text-warning-600">+7.3%</div>
              </div>
              <div className="kpi-card">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-secondary-600" />
                  <div className="kpi-label">Net Job Impact</div>
                </div>
                <div className="kpi-value text-2xl text-success-600">
                  +{maData.reduce((sum, deal) => sum + deal.employeeImpact.netChange, 0).toLocaleString()}
                </div>
              </div>
              <div className="kpi-card">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-success-600" />
                  <div className="kpi-label">Completed Deals</div>
                </div>
                <div className="kpi-value text-2xl text-success-600">
                  {maData.filter(deal => deal.status === 'completed').length}
                </div>
              </div>
            </div>

            {/* M&A Deals Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-secondary-200">
                <thead className="bg-secondary-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Deal
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Value
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Risk Impact
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Synergies
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Employee Impact
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-secondary-200">
                  {maData.map((deal) => (
                    <tr key={deal.id} className="hover:bg-secondary-50">
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-secondary-900">
                            {deal.acquiringCompany}
                          </div>
                          <div className="text-sm text-secondary-600">
                            acquiring {deal.targetCompany}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-sm text-secondary-900">
                          ${(deal.dealValue / 1000).toFixed(1)}B
                        </div>
                        <div className="text-sm text-secondary-600">
                          {deal.announcementDate}
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          deal.status === 'completed' ? 'bg-success-100 text-success-700' :
                          deal.status === 'pending' ? 'bg-warning-100 text-warning-700' :
                          'bg-secondary-100 text-secondary-700'
                        }`}>
                          {deal.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs">
                            <span>Pre:</span>
                            <span className="font-medium">{deal.riskImpact.preMergerRisk}</span>
                            <span>→</span>
                            <span className="font-medium">{deal.riskImpact.postMergerRisk}</span>
                            <span>Post:</span>
                          </div>
                          <div className="text-xs text-secondary-600">
                            Integration: {deal.riskImpact.integrationRisk}%
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-sm text-secondary-900">
                          ${(deal.synergies.realized / 1000).toFixed(1)}B
                        </div>
                        <div className="text-sm text-secondary-600">
                          {((deal.synergies.realized / deal.synergies.expected) * 100).toFixed(0)}% of target
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-sm text-secondary-900">
                          Net: {deal.employeeImpact.netChange > 0 ? '+' : ''}{deal.employeeImpact.netChange}
                        </div>
                        <div className="text-xs text-secondary-600">
                          {deal.employeeImpact.layoffs} layoffs, {deal.employeeImpact.newHires} hires
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* M&A Risk Analysis Chart */}
          <div className="content-card">
            <h5 className="font-semibold text-secondary-900 mb-4">M&A Risk Impact Analysis</h5>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={maData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="targetCompany" tick={{ fill: '#6b7280', fontSize: 10 }} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="riskImpact.preMergerRisk" fill="#10b981" name="Pre-Merger Risk" />
                <Bar dataKey="riskImpact.postMergerRisk" fill="#ef4444" name="Post-Merger Risk" />
                <Bar dataKey="riskImpact.integrationRisk" fill="#f59e0b" name="Integration Risk" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Supply Chain Analysis */}
      {activeTab === 'supply-chain' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Package className="w-4 h-4" />
              Vendor Risk Evaluation
            </h4>

            {/* Supply Chain Summary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="kpi-card">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="w-4 h-4 text-primary-600" />
                  <div className="kpi-label">Total Vendors</div>
                </div>
                <div className="kpi-value text-2xl">{supplyChainData.length}</div>
              </div>
              <div className="kpi-card">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-danger-600" />
                  <div className="kpi-label">Critical Risk</div>
                </div>
                <div className="kpi-value text-2xl text-danger-600">
                  {supplyChainData.filter(v => v.dependencyLevel === 'critical').length}
                </div>
              </div>
              <div className="kpi-card">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-4 h-4 text-secondary-600" />
                  <div className="kpi-label">Annual Spend</div>
                </div>
                <div className="kpi-value text-2xl">
                  ${(supplyChainData.reduce((sum, v) => sum + v.annualSpend, 0) / 1000).toFixed(0)}M
                </div>
              </div>
              <div className="kpi-card">
                <div className="flex items-center gap-2 mb-2">
                  <Globe className="w-4 h-4 text-warning-600" />
                  <div className="kpi-label">Geographic Risk</div>
                </div>
                <div className="kpi-value text-2xl text-warning-600">
                  {supplyChainData.filter(v => v.geographicRisk === 'high').length}
                </div>
              </div>
            </div>

            {/* Vendor Risk Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-secondary-200">
                <thead className="bg-secondary-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Vendor
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Dependency
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Risk Score
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Annual Spend
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Alternatives
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Performance
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-secondary-200">
                  {supplyChainData.map((vendor, index) => (
                    <tr key={index} className="hover:bg-secondary-50">
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-secondary-900">
                            {vendor.vendorName}
                          </div>
                          <div className="text-sm text-secondary-600">
                            {vendor.relationship}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 bg-secondary-100 rounded-full text-xs font-medium text-secondary-700">
                          {vendor.category}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDependencyColor(vendor.dependencyLevel)}`}>
                          {vendor.dependencyLevel}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(vendor.riskScore)}`}>
                          {vendor.riskScore}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-sm text-secondary-900">
                          ${(vendor.annualSpend / 1000).toFixed(0)}M
                        </div>
                        <div className="text-xs text-secondary-600">
                          {vendor.geographicRisk} geographic risk
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-sm text-secondary-900">
                          {vendor.alternativeVendors}
                        </div>
                        <div className="text-xs text-secondary-600">
                          alternatives
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="text-sm font-medium text-secondary-900">
                            {vendor.performanceScore}
                          </div>
                          <div className="text-xs text-secondary-600">
                            {vendor.complianceScore}
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Supply Chain Risk Distribution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="content-card">
              <h5 className="font-semibold text-secondary-900 mb-4">Vendor Risk Distribution</h5>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsPieChart>
                  <Pie
                    data={[
                      { name: 'Critical', value: supplyChainData.filter(v => v.dependencyLevel === 'critical').length, fill: '#ef4444' },
                      { name: 'High', value: supplyChainData.filter(v => v.dependencyLevel === 'high').length, fill: '#f59e0b' },
                      { name: 'Medium', value: supplyChainData.filter(v => v.dependencyLevel === 'medium').length, fill: '#3b82f6' },
                      { name: 'Low', value: supplyChainData.filter(v => v.dependencyLevel === 'low').length, fill: '#10b981' }
                    ]}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({name, value}) => `${name}: ${value}`}
                  >
                    <Cell fill="#ef4444" />
                    <Cell fill="#f59e0b" />
                    <Cell fill="#3b82f6" />
                    <Cell fill="#10b981" />
                  </Pie>
                  <Tooltip />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>

            <div className="content-card">
              <h5 className="font-semibold text-secondary-900 mb-4">Geographic Risk Analysis</h5>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={supplyChainData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="vendorName" tick={{ fill: '#6b7280', fontSize: 10 }} angle={-45} textAnchor="end" height={80} />
                  <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="riskScore" fill="#ef4444" name="Risk Score" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Customer Risk */}
      {activeTab === 'customer-risk' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Users className="w-4 h-4" />
              B2B Customer Health Monitoring
            </h4>

            {/* Customer Summary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="kpi-card">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-primary-600" />
                  <div className="kpi-label">Total Customers</div>
                </div>
                <div className="kpi-value text-2xl">{customerData.length}</div>
              </div>
              <div className="kpi-card">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-4 h-4 text-secondary-600" />
                  <div className="kpi-label">Contract Value</div>
                </div>
                <div className="kpi-value text-2xl">
                  ${(customerData.reduce((sum, c) => sum + c.contractValue, 0) / 1000).toFixed(1)}M
                </div>
              </div>
              <div className="kpi-card">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-warning-600" />
                  <div className="kpi-label">At Risk</div>
                </div>
                <div className="kpi-value text-2xl text-warning-600">
                  {customerData.filter(c => c.riskScore >= 50).length}
                </div>
              </div>
              <div className="kpi-card">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-success-600" />
                  <div className="kpi-label">High Retention</div>
                </div>
                <div className="kpi-value text-2xl text-success-600">
                  {customerData.filter(c => c.renewalProbability >= 80).length}
                </div>
              </div>
            </div>

            {/* Customer Risk Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-secondary-200">
                <thead className="bg-secondary-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Industry
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Contract Value
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Risk Score
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Renewal
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Satisfaction
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Growth
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-secondary-200">
                  {customerData.map((customer, index) => (
                    <tr key={index} className="hover:bg-secondary-50">
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-secondary-900">
                            {customer.customerName}
                          </div>
                          <div className="text-sm text-secondary-600">
                            {customer.relationship}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 bg-secondary-100 rounded-full text-xs font-medium text-secondary-700">
                          {customer.industry}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-sm text-secondary-900">
                          ${(customer.contractValue / 1000).toFixed(1)}M
                        </div>
                        <div className="text-xs text-secondary-600">
                          {customer.dependencyLevel} dependency
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(customer.riskScore)}`}>
                          {customer.riskScore}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-secondary-200 rounded-full h-2">
                            <div 
                              className="bg-success-600 h-2 rounded-full"
                              style={{ width: `${customer.renewalProbability}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-secondary-600">
                            {customer.renewalProbability}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-secondary-200 rounded-full h-2">
                            <div 
                              className="bg-primary-600 h-2 rounded-full"
                              style={{ width: `${customer.satisfactionScore}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-secondary-600">
                            {customer.satisfactionScore}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          customer.growthPotential === 'high' ? 'bg-success-100 text-success-700' :
                          customer.growthPotential === 'medium' ? 'bg-primary-100 text-primary-700' :
                          'bg-secondary-100 text-secondary-700'
                        }`}>
                          {customer.growthPotential}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Customer Health Analysis */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="content-card">
              <h5 className="font-semibold text-secondary-900 mb-4">Risk vs Renewal Probability</h5>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={customerData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="customerName" tick={{ fill: '#6b7280', fontSize: 10 }} angle={-45} textAnchor="end" height={80} />
                  <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="riskScore" fill="#ef4444" name="Risk Score" />
                  <Bar dataKey="renewalProbability" fill="#10b981" name="Renewal %" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="content-card">
              <h5 className="font-semibold text-secondary-900 mb-4">Customer Distribution by Industry</h5>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsPieChart>
                  <Pie
                    data={[
                      { name: 'Technology', value: customerData.filter(c => c.industry === 'Technology').length, fill: '#3b82f6' },
                      { name: 'Finance', value: customerData.filter(c => c.industry === 'Finance').length, fill: '#10b981' },
                      { name: 'Healthcare', value: customerData.filter(c => c.industry === 'Healthcare').length, fill: '#f59e0b' },
                      { name: 'Retail', value: customerData.filter(c => c.industry === 'Retail').length, fill: '#ef4444' },
                      { name: 'Manufacturing', value: customerData.filter(c => c.industry === 'Manufacturing').length, fill: '#8b5cf6' }
                    ]}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({name, value}) => `${name}: ${value}`}
                  >
                    <Cell fill="#3b82f6" />
                    <Cell fill="#10b981" />
                    <Cell fill="#f59e0b" />
                    <Cell fill="#ef4444" />
                    <Cell fill="#8b5cf6" />
                  </Pie>
                  <Tooltip />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketIntelligence;
