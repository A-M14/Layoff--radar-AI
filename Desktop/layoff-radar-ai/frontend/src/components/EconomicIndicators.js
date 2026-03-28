import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Users, Building, Globe, AlertTriangle, CheckCircle, Calendar } from 'lucide-react';

const EconomicIndicators = ({ companyData }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('6months');
  const [selectedIndicators, setSelectedIndicators] = useState(['gdp', 'unemployment', 'inflation', 'interestRates']);

  // Mock economic data
  const generateEconomicData = (months) => {
    const data = [];
    const now = new Date();
    
    for (let i = months - 1; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        gdp: 2.5 + Math.sin(i * 0.2) * 1.5 + Math.random() * 0.5,
        unemployment: 4.2 + Math.cos(i * 0.3) * 1.2 + Math.random() * 0.3,
        inflation: 3.1 + Math.sin(i * 0.4) * 1.8 + Math.random() * 0.4,
        interestRates: 4.5 + Math.sin(i * 0.25) * 0.8 + Math.random() * 0.2,
        consumerConfidence: 95 + Math.cos(i * 0.35) * 15 + Math.random() * 5,
        manufacturingIndex: 50 + Math.sin(i * 0.3) * 8 + Math.random() * 3,
        housingMarket: 180 + Math.cos(i * 0.2) * 20 + Math.random() * 10,
        stockMarket: 4500 + Math.sin(i * 0.4) * 800 + Math.random() * 200
      });
    }
    
    return data;
  };

  const timeframes = {
    '3months': 3,
    '6months': 6,
    '1year': 12,
    '2years': 24
  };

  const economicData = generateEconomicData(timeframes[selectedTimeframe]);

  const indicators = [
    { 
      key: 'gdp', 
      label: 'GDP Growth', 
      unit: '%', 
      icon: <TrendingUp className="w-4 h-4" />,
      color: '#22c55e',
      description: 'Gross Domestic Product growth rate',
      impact: 'high'
    },
    { 
      key: 'unemployment', 
      label: 'Unemployment Rate', 
      unit: '%', 
      icon: <Users className="w-4 h-4" />,
      color: '#ef4444',
      description: 'National unemployment percentage',
      impact: 'high'
    },
    { 
      key: 'inflation', 
      label: 'Inflation Rate', 
      unit: '%', 
      icon: <DollarSign className="w-4 h-4" />,
      color: '#f59e0b',
      description: 'Consumer price index change',
      impact: 'medium'
    },
    { 
      key: 'interestRates', 
      label: 'Interest Rates', 
      unit: '%', 
      icon: <Building className="w-4 h-4" />,
      color: '#0ea5e9',
      description: 'Federal funds rate',
      impact: 'high'
    },
    { 
      key: 'consumerConfidence', 
      label: 'Consumer Confidence', 
      unit: '', 
      icon: <CheckCircle className="w-4 h-4" />,
      color: '#d946ef',
      description: 'Consumer sentiment index',
      impact: 'medium'
    },
    { 
      key: 'manufacturingIndex', 
      label: 'Manufacturing PMI', 
      unit: '', 
      icon: <Globe className="w-4 h-4" />,
      color: '#64748b',
      description: 'Purchasing managers index',
      impact: 'medium'
    }
  ];

  const calculateCorrelation = (economicData, companyRisk) => {
    // Simplified correlation calculation
    const correlations = {};
    
    indicators.forEach(indicator => {
      const economicValues = economicData.map(d => d[indicator.key]);
      const avgEconomic = economicValues.reduce((a, b) => a + b, 0) / economicValues.length;
      
      // Mock correlation based on indicator type
      if (indicator.key === 'unemployment' || indicator.key === 'inflation') {
        correlations[indicator.key] = 0.7 + Math.random() * 0.2; // Positive correlation with risk
      } else if (indicator.key === 'gdp' || indicator.key === 'consumerConfidence') {
        correlations[indicator.key] = -0.6 - Math.random() * 0.2; // Negative correlation with risk
      } else {
        correlations[indicator.key] = (Math.random() - 0.5) * 0.8; // Random correlation
      }
    });
    
    return correlations;
  };

  const correlations = calculateCorrelation(economicData, companyData);

  const getCorrelationColor = (correlation) => {
    if (correlation > 0.5) return 'text-danger-600';
    if (correlation < -0.5) return 'text-success-600';
    return 'text-warning-600';
  };

  const getCorrelationIcon = (correlation) => {
    if (correlation > 0.5) return <TrendingUp className="w-4 h-4" />;
    if (correlation < -0.5) return <TrendingDown className="w-4 h-4" />;
    return <AlertTriangle className="w-4 h-4" />;
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high': return 'bg-danger-100 text-danger-800';
      case 'medium': return 'bg-warning-100 text-warning-800';
      case 'low': return 'bg-success-100 text-success-800';
      default: return 'bg-secondary-100 text-secondary-800';
    }
  };

  const radarData = indicators.map(indicator => ({
    subject: indicator.label,
    correlation: Math.abs(correlations[indicator.key]) * 100,
    fullMark: 100
  }));

  const filteredData = economicData.map(item => {
    const filtered = { date: item.date };
    selectedIndicators.forEach(indicator => {
      filtered[indicator] = item[indicator];
    });
    return filtered;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text">Economic Indicators</h3>
        <div className="flex gap-3">
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="3months">Last 3 Months</option>
            <option value="6months">Last 6 Months</option>
            <option value="1year">Last Year</option>
            <option value="2years">Last 2 Years</option>
          </select>
        </div>
      </div>

      {/* Economic Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {indicators.slice(0, 3).map((indicator) => {
          const latestValue = economicData[economicData.length - 1][indicator.key];
          const correlation = correlations[indicator.key];
          
          return (
            <div className="kpi-card">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-primary-100 text-primary-600">
                    {indicator.icon}
                  </div>
                  <div className="kpi-label">{indicator.label}</div>
                </div>
                {getCorrelationIcon(correlation)}
              </div>
              <div className="kpi-value text-2xl">
                {latestValue.toFixed(2)}{indicator.unit}
              </div>
              <div className={`flex items-center gap-1 text-sm ${getCorrelationColor(correlation)}`}>
                <span>{correlation > 0 ? '+' : ''}{(correlation * 100).toFixed(1)}% correlation</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Indicator Selection */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Select Indicators to Display</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {indicators.map((indicator) => (
            <label key={indicator.key} className="flex items-center gap-3 p-3 border border-secondary-200 rounded-lg cursor-pointer hover:bg-secondary-50">
              <input
                type="checkbox"
                checked={selectedIndicators.includes(indicator.key)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedIndicators([...selectedIndicators, indicator.key]);
                  } else {
                    setSelectedIndicators(selectedIndicators.filter(i => i !== indicator.key));
                  }
                }}
                className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
              />
              <div className="flex items-center gap-2">
                <div className="p-1 rounded" style={{ backgroundColor: `${indicator.color}20` }}>
                  <div style={{ color: indicator.color }}>
                    {indicator.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{indicator.label}</div>
                  <div className="text-xs text-secondary-600">{indicator.description}</div>
                </div>
              </div>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getImpactColor(indicator.impact)}`}>
                {indicator.impact}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Economic Trends Chart */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Economic Trends</h4>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="date" 
              tick={{ fill: '#6b7280', fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Legend />
            {selectedIndicators.map((indicatorKey) => {
              const indicator = indicators.find(i => i.key === indicatorKey);
              return (
                <Line
                  key={indicatorKey}
                  type="monotone"
                  dataKey={indicatorKey}
                  stroke={indicator.color}
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  name={indicator.label}
                />
              );
            })}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Correlation Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Risk Correlation Analysis</h4>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#6b7280', fontSize: 10 }} />
              <Radar
                name="Correlation Strength"
                dataKey="correlation"
                stroke="#0ea5e9"
                fill="#0ea5e9"
                fillOpacity={0.6}
              />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Correlation Details</h4>
          <div className="space-y-3">
            {indicators.map((indicator) => {
              const correlation = correlations[indicator.key];
              const latestValue = economicData[economicData.length - 1][indicator.key];
              
              return (
                <div key={indicator.key} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg" style={{ backgroundColor: `${indicator.color}20` }}>
                      <div style={{ color: indicator.color }}>
                        {indicator.icon}
                      </div>
                    </div>
                    <div>
                      <div className="font-medium text-sm">{indicator.label}</div>
                      <div className="text-xs text-secondary-600">
                        Current: {latestValue.toFixed(2)}{indicator.unit}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`flex items-center gap-1 font-medium ${getCorrelationColor(correlation)}`}>
                      {getCorrelationIcon(correlation)}
                      <span>{correlation > 0 ? '+' : ''}{(correlation * 100).toFixed(1)}%</span>
                    </div>
                    <div className="text-xs text-secondary-600">correlation</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Economic Impact Assessment */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Economic Impact Assessment</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Current Economic Environment</h5>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${economicData[economicData.length - 1].gdp > 2 ? 'bg-success-500' : 'bg-danger-500'}`}></div>
                <span className="text-sm text-secondary-700">
                  GDP Growth: {economicData[economicData.length - 1].gdp > 2 ? 'Expanding' : 'Contracting'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${economicData[economicData.length - 1].unemployment < 5 ? 'bg-success-500' : 'bg-warning-500'}`}></div>
                <span className="text-sm text-secondary-700">
                  Labor Market: {economicData[economicData.length - 1].unemployment < 5 ? 'Strong' : 'Moderate'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${economicData[economicData.length - 1].inflation < 3 ? 'bg-success-500' : 'bg-warning-500'}`}></div>
                <span className="text-sm text-secondary-700">
                  Inflation: {economicData[economicData.length - 1].inflation < 3 ? 'Controlled' : 'Elevated'}
                </span>
              </div>
            </div>
          </div>
          
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Risk Impact Summary</h5>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-secondary-700">High Impact Indicators:</span>
                <span className="text-sm font-medium">3 of 6</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-secondary-700">Overall Economic Risk:</span>
                <span className="text-sm font-medium text-warning-600">Moderate</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-secondary-700">Recommended Action:</span>
                <span className="text-sm font-medium">Monitor Closely</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Economic Calendar */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Upcoming Economic Events</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-primary-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-primary-600" />
              <div>
                <div className="font-medium text-sm">Fed Interest Rate Decision</div>
                <div className="text-xs text-secondary-600">In 3 days</div>
              </div>
            </div>
            <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">High Impact</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-warning-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-warning-600" />
              <div>
                <div className="font-medium text-sm">GDP Growth Report</div>
                <div className="text-xs text-secondary-600">In 1 week</div>
              </div>
            </div>
            <span className="px-2 py-1 bg-warning-100 text-warning-700 rounded-full text-xs font-medium">Medium Impact</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-secondary-600" />
              <div>
                <div className="font-medium text-sm">Unemployment Data</div>
                <div className="text-xs text-secondary-600">In 2 weeks</div>
              </div>
            </div>
            <span className="px-2 py-1 bg-secondary-100 text-secondary-700 rounded-full text-xs font-medium">Low Impact</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EconomicIndicators;
