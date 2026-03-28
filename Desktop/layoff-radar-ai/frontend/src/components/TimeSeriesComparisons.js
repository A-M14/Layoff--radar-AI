import React, { useState, useMemo } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Activity, Calendar, Plus, X, Settings, BarChart3 } from 'lucide-react';

const TimeSeriesComparisons = ({ companyData }) => {
  const [selectedCompanies, setSelectedCompanies] = useState(['Apple', 'Microsoft', 'Google']);
  const [timeRange, setTimeRange] = useState('6months');
  const [selectedMetrics, setSelectedMetrics] = useState(['riskScore', 'stockPerformance']);
  const [isEditMode, setIsEditMode] = useState(false);

  // Mock companies data
  const availableCompanies = [
    { id: 'apple', name: 'Apple Inc.', ticker: 'AAPL', industry: 'Technology', color: '#000000' },
    { id: 'microsoft', name: 'Microsoft Corp.', ticker: 'MSFT', industry: 'Technology', color: '#00A4EF' },
    { id: 'google', name: 'Alphabet Inc.', ticker: 'GOOGL', industry: 'Technology', color: '#4285F4' },
    { id: 'amazon', name: 'Amazon Inc.', ticker: 'AMZN', industry: 'E-commerce', color: '#FF9900' },
    { id: 'tesla', name: 'Tesla Inc.', ticker: 'TSLA', industry: 'Automotive', color: '#CC0000' },
    { id: 'meta', name: 'Meta Platforms', ticker: 'META', industry: 'Social Media', color: '#1877F2' },
    { id: 'netflix', name: 'Netflix Inc.', ticker: 'NFLX', industry: 'Entertainment', color: '#E50914' },
    { id: 'nvidia', name: 'NVIDIA Corp.', ticker: 'NVDA', industry: 'Semiconductor', color: '#76B900' }
  ];

  const metrics = [
    { key: 'riskScore', label: 'Risk Score', unit: '', color: '#ef4444' },
    { key: 'stockPerformance', label: 'Stock Performance', unit: '%', color: '#22c55e' },
    { key: 'hiringTrends', label: 'Hiring Index', unit: '', color: '#0ea5e9' },
    { key: 'newsSentiment', label: 'News Sentiment', unit: '', color: '#d946ef' },
    { key: 'marketCap', label: 'Market Cap', unit: 'B', color: '#f59e0b' },
    { key: 'revenue', label: 'Revenue', unit: 'B', color: '#64748b' }
  ];

  // Generate time series data
  const generateTimeSeriesData = (months) => {
    const data = [];
    const now = new Date();
    
    for (let i = months - 1; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const dataPoint = {
        date: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
      };

      selectedCompanies.forEach(company => {
        const baseValue = {
          riskScore: 35 + Math.random() * 30,
          stockPerformance: -10 + Math.random() * 40,
          hiringTrends: 80 + Math.random() * 40,
          newsSentiment: -0.5 + Math.random() * 1.5,
          marketCap: 500 + Math.random() * 2000,
          revenue: 50 + Math.random() * 200
        };

        // Add some trend and noise
        Object.keys(baseValue).forEach(key => {
          const trend = Math.sin(i * 0.3) * 10;
          const noise = (Math.random() - 0.5) * 5;
          dataPoint[`${company}_${key}`] = Math.max(0, baseValue[key] + trend + noise);
        });
      });

      data.push(dataPoint);
    }
    
    return data;
  };

  const timeRanges = {
    '3months': 3,
    '6months': 6,
    '1year': 12,
    '2years': 24
  };

  const timeSeriesData = generateTimeSeriesData(timeRanges[timeRange]);

  const addCompany = (companyId) => {
    const company = availableCompanies.find(c => c.id === companyId);
    if (company && !selectedCompanies.includes(company.name)) {
      setSelectedCompanies([...selectedCompanies, company.name]);
    }
  };

  const removeCompany = (companyName) => {
    setSelectedCompanies(selectedCompanies.filter(c => c !== companyName));
  };

  const getComparisonStats = () => {
    const latestData = timeSeriesData[timeSeriesData.length - 1];
    const stats = [];

    selectedCompanies.forEach(companyName => {
      const riskScore = latestData[`${companyName.replace(/\s+/g, '')}_riskScore`] || 0;
      const stockPerformance = latestData[`${companyName.replace(/\s+/g, '')}_stockPerformance`] || 0;
      
      stats.push({
        name: companyName,
        riskScore,
        stockPerformance,
        avgRisk: riskScore,
        trend: stockPerformance > 0 ? 'up' : 'down'
      });
    });

    return stats.sort((a, b) => a.riskScore - b.riskScore);
  };

  const comparisonStats = getComparisonStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary-600" />
          Multi-Company Time Series Analysis
        </h3>
        <div className="flex items-center gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="3months">Last 3 Months</option>
            <option value="6months">Last 6 Months</option>
            <option value="1year">Last Year</option>
            <option value="2years">Last 2 Years</option>
          </select>
          <button
            onClick={() => setIsEditMode(!isEditMode)}
            className={`btn-secondary ${isEditMode ? 'bg-primary-100 text-primary-700' : ''}`}
          >
            <Settings className="w-4 h-4" />
            {isEditMode ? 'Done' : 'Edit'}
          </button>
        </div>
      </div>

      {/* Company Selection */}
      <div className="content-card">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-secondary-900">Selected Companies ({selectedCompanies.length})</h4>
          {isEditMode && (
            <select
              onChange={(e) => {
                if (e.target.value) {
                  addCompany(e.target.value);
                  e.target.value = '';
                }
              }}
              className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
            >
              <option value="">Add Company...</option>
              {availableCompanies
                .filter(c => !selectedCompanies.includes(c.name))
                .map(company => (
                  <option key={company.id} value={company.id}>
                    {company.name} ({company.ticker})
                  </option>
                ))}
            </select>
          )}
        </div>
        
        <div className="flex flex-wrap gap-2">
          {selectedCompanies.map(companyName => {
            const company = availableCompanies.find(c => c.name === companyName);
            return (
              <div
                key={companyName}
                className="flex items-center gap-2 px-3 py-2 bg-secondary-100 rounded-full"
                style={{ borderLeft: `4px solid ${company?.color || '#6b7280'}` }}
              >
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: company?.color || '#6b7280' }}></div>
                <span className="text-sm font-medium">{companyName}</span>
                {company && <span className="text-xs text-secondary-600">({company.ticker})</span>}
                {isEditMode && (
                  <button
                    onClick={() => removeCompany(companyName)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Metric Selection */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Metrics to Display</h4>
        <div className="flex flex-wrap gap-2">
          {metrics.map(metric => (
            <label key={metric.key} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedMetrics.includes(metric.key)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedMetrics([...selectedMetrics, metric.key]);
                  } else {
                    setSelectedMetrics(selectedMetrics.filter(m => m !== metric.key));
                  }
                }}
                className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
              />
              <span className="text-sm text-secondary-700">{metric.label}</span>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: metric.color }}></div>
            </label>
          ))}
        </div>
      </div>

      {/* Comparison Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {comparisonStats.slice(0, 3).map((stat, index) => (
          <div key={index} className="kpi-card">
            <div className="flex items-center justify-between mb-2">
              <div className="kpi-label">{stat.name}</div>
              {stat.trend === 'up' ? (
                <TrendingUp className="w-4 h-4 text-success-600" />
              ) : (
                <TrendingDown className="w-4 h-4 text-danger-600" />
              )}
            </div>
            <div className="kpi-value text-2xl">{stat.riskScore.toFixed(1)}</div>
            <div className="text-sm text-secondary-600">Risk Score</div>
            <div className="text-sm font-medium text-success-600">
              Stock: {stat.stockPerformance.toFixed(1)}%
            </div>
          </div>
        ))}
      </div>

      {/* Time Series Charts */}
      <div className="space-y-6">
        {selectedMetrics.map(metricKey => {
          const metric = metrics.find(m => m.key === metricKey);
          return (
            <div key={metricKey} className="content-card">
              <h4 className="font-semibold text-secondary-900 mb-4">{metric.label} Over Time</h4>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={timeSeriesData}>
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
                    formatter={(value) => [
                      typeof value === 'number' ? value.toFixed(2) : value,
                      metric.unit
                    ]}
                  />
                  <Legend />
                  {selectedCompanies.map(companyName => {
                    const company = availableCompanies.find(c => c.name === companyName);
                    const dataKey = `${companyName.replace(/\s+/g, '')}_${metricKey}`;
                    return (
                      <Line
                        key={companyName}
                        type="monotone"
                        dataKey={dataKey}
                        stroke={company?.color || '#6b7280'}
                        strokeWidth={2}
                        dot={{ r: 3 }}
                        name={companyName}
                      />
                    );
                  })}
                </LineChart>
              </ResponsiveContainer>
            </div>
          );
        })}
      </div>

      {/* Detailed Comparison Table */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Company Comparison Summary</h4>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-secondary-200">
            <thead className="bg-secondary-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Risk Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Stock Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Industry
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Trend
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-secondary-200">
              {comparisonStats.map((stat, index) => {
                const company = availableCompanies.find(c => c.name === stat.name);
                return (
                  <tr key={index} className="hover:bg-secondary-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: company?.color || '#6b7280' }}></div>
                        <div>
                          <div className="text-sm font-medium text-secondary-900">{stat.name}</div>
                          <div className="text-xs text-secondary-600">{company?.ticker}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium">{stat.riskScore.toFixed(1)}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-medium ${stat.stockPerformance > 0 ? 'text-success-600' : 'text-danger-600'}`}>
                        {stat.stockPerformance > 0 ? '+' : ''}{stat.stockPerformance.toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-600">
                      {company?.industry}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {stat.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4 text-success-600" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-danger-600" />
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Correlation Analysis */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Risk Correlation Analysis</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Risk vs Stock Performance</h5>
            <div className="space-y-2">
              {comparisonStats.map((stat, index) => {
                const correlation = -0.65 + Math.random() * 0.3; // Mock correlation
                return (
                  <div key={index} className="flex items-center justify-between p-2 bg-secondary-50 rounded">
                    <span className="text-sm">{stat.name}</span>
                    <span className="text-sm font-medium">
                      {correlation.toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Key Insights</h5>
            <div className="space-y-2 text-sm text-secondary-600">
              <p>• Higher risk scores generally correlate with lower stock performance</p>
              <p>• Technology sector shows highest volatility in both metrics</p>
              <p>• Companies with strong fundamentals show lower risk scores</p>
              <p>• Market sentiment significantly impacts short-term risk assessments</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeSeriesComparisons;
