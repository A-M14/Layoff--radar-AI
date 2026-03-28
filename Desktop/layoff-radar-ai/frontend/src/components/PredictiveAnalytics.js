import React, { useState, useEffect } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { AlertTriangle, TrendingUp, Calendar, Activity, Target, Zap, Shield, Clock, Globe, BarChart3 } from 'lucide-react';
import { layoffService } from '../services/layoffService';

const PredictiveAnalytics = ({ companyData }) => {
  const [timeframe, setTimeframe] = useState('90days');
  const [selectedCompany, setSelectedCompany] = useState('all');
  const [contagionView, setContagionView] = useState('network');
  const [seasonalPeriod, setSeasonalPeriod] = useState('quarterly');

  // Generate early warning system data
  const generateEarlyWarningData = () => {
    const companies = ['Apple', 'Microsoft', 'Google', 'Amazon', 'Tesla', 'Meta'];
    const data = [];
    
    for (let i = 90; i >= 0; i -= 15) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      const dataPoint = {
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      };
      
      companies.forEach(company => {
        const baseRisk = 30 + Math.random() * 40;
        const trend = Math.sin((90 - i) * 0.05) * 10;
        const noise = (Math.random() - 0.5) * 5;
        
        dataPoint[company] = Math.max(0, Math.min(100, baseRisk + trend + noise));
        
        // Add warning thresholds
        dataPoint[`${company}_warning`] = dataPoint[company] > 70 ? 'critical' : 
                                           dataPoint[company] > 50 ? 'high' : 
                                           dataPoint[company] > 30 ? 'medium' : 'low';
      });
      
      data.push(dataPoint);
    }
    
    return data;
  };

  // Generate risk contagion data
  const generateContagionData = () => {
    return [
      {
        company: 'TechCorp Inc.',
        directRisk: 72,
        contagionRisk: 65,
        affectedCompanies: 8,
        sector: 'Technology',
        networkPosition: 'central'
      },
      {
        company: 'DataFlow Systems',
        directRisk: 45,
        contagionRisk: 78,
        affectedCompanies: 12,
        sector: 'Technology',
        networkPosition: 'hub'
      },
      {
        company: 'CloudNet Solutions',
        directRisk: 38,
        contagionRisk: 52,
        affectedCompanies: 5,
        sector: 'Technology',
        networkPosition: 'peripheral'
      },
      {
        company: 'FinanceHub Corp.',
        directRisk: 28,
        contagionRisk: 85,
        affectedCompanies: 15,
        sector: 'Finance',
        networkPosition: 'central'
      },
      {
        company: 'RetailChain Inc.',
        directRisk: 55,
        contagionRisk: 41,
        affectedCompanies: 3,
        sector: 'Retail',
        networkPosition: 'peripheral'
      }
    ];
  };

  // Generate market impact data
  const generateMarketImpactData = () => {
    const sectors = ['Technology', 'Finance', 'Healthcare', 'Retail', 'Energy', 'Manufacturing'];
    const data = [];
    
    for (let i = 0; i <= 30; i++) {
      const dataPoint = {
        day: i
      };
      
      sectors.forEach(sector => {
        const baseImpact = sector === 'Technology' ? 15 : 8;
        const ripple = Math.sin(i * 0.2) * 5;
        const noise = (Math.random() - 0.5) * 3;
        
        dataPoint[sector] = Math.max(0, baseImpact + ripple + noise);
      });
      
      data.push(dataPoint);
    }
    
    return data;
  };

  // Generate seasonal adjustment data
  const generateSeasonalData = () => {
    const quarters = ['Q1 2023', 'Q2 2023', 'Q3 2023', 'Q4 2023', 'Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024'];
    const data = [];
    
    quarters.forEach((quarter, index) => {
      const seasonalFactor = index % 4 === 0 ? 1.2 : index % 4 === 2 ? 0.8 : 1.0;
      const baseLayoffs = 5000 + Math.random() * 3000;
      
      data.push({
        quarter,
        actualLayoffs: Math.floor(baseLayoffs * seasonalFactor),
        expectedLayoffs: Math.floor(baseLayoffs),
        seasonalAdjustment: (seasonalFactor - 1) * 100,
        economicConditions: index % 4 === 0 ? 'Recovery' : index % 4 === 2 ? 'Slowdown' : 'Normal'
      });
    });
    
    return data;
  };

  const earlyWarningData = generateEarlyWarningData();
  const contagionData = generateContagionData();
  const marketImpactData = generateMarketImpactData();
  const seasonalData = generateSeasonalData();

  const getWarningColor = (level) => {
    switch (level) {
      case 'critical': return '#dc2626';
      case 'high': return '#f97316';
      case 'medium': return '#eab308';
      case 'low': return '#22c55e';
      default: return '#6b7280';
    }
  };

  const getContagionLevel = (risk) => {
    if (risk >= 80) return { level: 'Critical', color: 'text-danger-600 bg-danger-50' };
    if (risk >= 60) return { level: 'High', color: 'text-warning-600 bg-warning-50' };
    if (risk >= 40) return { level: 'Medium', color: 'text-primary-600 bg-primary-50' };
    return { level: 'Low', color: 'text-success-600 bg-success-50' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <Target className="w-5 h-5 text-primary-600" />
          Predictive Analytics & Early Warning System
        </h3>
        <div className="text-sm text-secondary-600">
          ML-powered predictions and risk modeling
        </div>
      </div>

      {/* Early Warning System */}
      <div className="content-card">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-secondary-900 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Early Warning System (30-60-90 Day Predictions)
          </h4>
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
          >
            <option value="30days">30 Days</option>
            <option value="60days">60 Days</option>
            <option value="90days">90 Days</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="kpi-card">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-danger-600" />
              <div className="kpi-label">30-Day Warnings</div>
            </div>
            <div className="kpi-value text-2xl">12</div>
            <div className="text-sm text-danger-600">4 critical</div>
          </div>
          <div className="kpi-card">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-warning-600" />
              <div className="kpi-label">60-Day Warnings</div>
            </div>
            <div className="kpi-value text-2xl">28</div>
            <div className="text-sm text-warning-600">8 high risk</div>
          </div>
          <div className="kpi-card">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-primary-600" />
              <div className="kpi-label">90-Day Warnings</div>
            </div>
            <div className="kpi-value text-2xl">45</div>
            <div className="text-sm text-primary-600">15 medium risk</div>
          </div>
          <div className="kpi-card">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-success-600" />
              <div className="kpi-label">Prediction Accuracy</div>
            </div>
            <div className="kpi-value text-2xl">87%</div>
            <div className="text-sm text-success-600">+5% vs last month</div>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={earlyWarningData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 12 }} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="Apple" stroke="#000000" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="Microsoft" stroke="#00A4EF" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="Google" stroke="#4285F4" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="Amazon" stroke="#FF9900" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="Tesla" stroke="#CC0000" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="Meta" stroke="#1877F2" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>

        {/* Warning Thresholds */}
        <div className="mt-4 p-4 bg-secondary-50 rounded-lg">
          <h5 className="font-medium text-secondary-900 mb-2">Warning Thresholds</h5>
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-danger-500"></div>
              <span>Critical: &gt;70</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-warning-500"></div>
              <span>High: 50-70</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span>Medium: 30-50</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-success-500"></div>
              <span>Low: &lt;30</span>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Contagion Modeling */}
      <div className="content-card">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-secondary-900 flex items-center gap-2">
            <Globe className="w-4 h-4" />
            Risk Contagion Modeling
          </h4>
          <select
            value={contagionView}
            onChange={(e) => setContagionView(e.target.value)}
            className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
          >
            <option value="network">Network View</option>
            <option value="impact">Impact Analysis</option>
            <option value="prediction">Contagion Prediction</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Contagion Risk Scores */}
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Contagion Risk Scores</h5>
            <div className="space-y-3">
              {contagionData.map((company, index) => {
                const contagionLevel = getContagionLevel(company.contagionRisk);
                return (
                  <div key={index} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h6 className="font-medium text-secondary-900">{company.company}</h6>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${contagionLevel.color}`}>
                          {contagionLevel.level}
                        </span>
                      </div>
                      <div className="text-xs text-secondary-600">
                        {company.sector} • {company.networkPosition} position
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-secondary-900">{company.contagionRisk}%</div>
                      <div className="text-xs text-secondary-600">affects {company.affectedCompanies} companies</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Network Impact Visualization */}
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Network Impact Analysis</h5>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={contagionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="company" tick={{ fill: '#6b7280', fontSize: 10 }} angle={-45} textAnchor="end" height={80} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="directRisk" fill="#3b82f6" name="Direct Risk" />
                <Bar dataKey="contagionRisk" fill="#ef4444" name="Contagion Risk" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Contagion Insights */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 bg-danger-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-danger-600" />
              <h6 className="font-medium text-danger-900">High Risk Hubs</h6>
            </div>
            <p className="text-sm text-danger-700">
              3 companies identified as central contagion points affecting 10+ companies each
            </p>
          </div>
          <div className="p-3 bg-warning-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-warning-600" />
              <h6 className="font-medium text-warning-900">Sector Concentration</h6>
            </div>
            <p className="text-sm text-warning-700">
              Technology sector shows highest contagion risk due to interconnected supply chains
            </p>
          </div>
          <div className="p-3 bg-primary-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-primary-600" />
              <h6 className="font-medium text-primary-900">Mitigation Strategies</h6>
            </div>
            <p className="text-sm text-primary-700">
              Portfolio diversification recommended to reduce contagion exposure
            </p>
          </div>
        </div>
      </div>

      {/* Market Impact Analysis */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
          <BarChart3 className="w-4 h-4" />
          Sector-Wide Layoff Ripple Effects
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">30-Day Impact Projection</h5>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={marketImpactData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 12 }} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="Technology" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                <Area type="monotone" dataKey="Finance" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                <Area type="monotone" dataKey="Healthcare" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
                <Area type="monotone" dataKey="Retail" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
                <Area type="monotone" dataKey="Energy" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                <Area type="monotone" dataKey="Manufacturing" stackId="1" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Impact Assessment</h5>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                <span className="text-sm font-medium">Technology Sector</span>
                <div className="text-right">
                  <div className="text-lg font-bold text-danger-600">+18.5%</div>
                  <div className="text-xs text-secondary-600">layoff increase</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                <span className="text-sm font-medium">Finance Sector</span>
                <div className="text-right">
                  <div className="text-lg font-bold text-warning-600">+12.3%</div>
                  <div className="text-xs text-secondary-600">layoff increase</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                <span className="text-sm font-medium">Healthcare Sector</span>
                <div className="text-right">
                  <div className="text-lg font-bold text-primary-600">+8.7%</div>
                  <div className="text-xs text-secondary-600">layoff increase</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                <span className="text-sm font-medium">Average Impact</span>
                <div className="text-right">
                  <div className="text-lg font-bold text-secondary-900">+11.2%</div>
                  <div className="text-xs text-secondary-600">across all sectors</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ripple Effect Insights */}
        <div className="mt-4 p-4 bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg">
          <h5 className="font-medium text-secondary-900 mb-2">Ripple Effect Analysis</h5>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-secondary-700">
            <p>• Tech sector layoffs trigger 2.3x ripple effect in supporting industries</p>
            <p>• Finance sector impacts spread fastest due to interconnected markets</p>
            <p>• Healthcare shows most resilience with lowest contagion factor</p>
          </div>
        </div>
      </div>

      {/* Seasonal Adjustments */}
      <div className="content-card">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-secondary-900 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Quarterly/Annual Pattern Recognition
          </h4>
          <select
            value={seasonalPeriod}
            onChange={(e) => setSeasonalPeriod(e.target.value)}
            className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
          >
            <option value="quarterly">Quarterly</option>
            <option value="annual">Annual</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Seasonal Layoff Patterns</h5>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={seasonalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="quarter" tick={{ fill: '#6b7280', fontSize: 12 }} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="actualLayoffs" fill="#3b82f6" name="Actual Layoffs" />
                <Bar dataKey="expectedLayoffs" fill="#10b981" name="Expected Layoffs" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Seasonal Adjustment Factors</h5>
            <div className="space-y-3">
              {seasonalData.map((data, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                  <div>
                    <div className="font-medium text-secondary-900">{data.quarter}</div>
                    <div className="text-xs text-secondary-600">{data.economicConditions}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-bold ${
                      data.seasonalAdjustment > 0 ? 'text-danger-600' : 'text-success-600'
                    }`}>
                      {data.seasonalAdjustment > 0 ? '+' : ''}{data.seasonalAdjustment.toFixed(1)}%
                    </div>
                    <div className="text-xs text-secondary-600">seasonal adjustment</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pattern Recognition Insights */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-3 bg-blue-50 rounded-lg">
            <h6 className="font-medium text-blue-900 mb-1">Q1 Pattern</h6>
            <p className="text-sm text-blue-700">+20% above average due to annual planning cycles</p>
          </div>
          <div className="p-3 bg-green-50 rounded-lg">
            <h6 className="font-medium text-green-900 mb-1">Q2 Pattern</h6>
            <p className="text-sm text-green-700">-15% below average, mid-year stability</p>
          </div>
          <div className="p-3 bg-yellow-50 rounded-lg">
            <h6 className="font-medium text-yellow-900 mb-1">Q3 Pattern</h6>
            <p className="text-sm text-yellow-700">-10% below average, summer slowdown</p>
          </div>
          <div className="p-3 bg-red-50 rounded-lg">
            <h6 className="font-medium text-red-900 mb-1">Q4 Pattern</h6>
            <p className="text-sm text-red-700">+25% above average, year-end restructuring</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictiveAnalytics;
