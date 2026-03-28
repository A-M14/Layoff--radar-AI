import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Calendar, TrendingUp, TrendingDown, Activity, Clock } from 'lucide-react';

const HistoricalTrendAnalysis = ({ companyData }) => {
  const [timeRange, setTimeRange] = useState('6months');
  const [selectedMetrics, setSelectedMetrics] = useState(['riskScore', 'layoffRate', 'stockPerformance']);

  // Mock historical data
  const generateHistoricalData = (months) => {
    const data = [];
    const now = new Date();
    
    for (let i = months - 1; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const baseRisk = 45 + Math.random() * 20 - 10;
      const baseLayoff = 2.5 + Math.random() * 2;
      const baseStock = 100 + Math.random() * 40 - 20;
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        month: date.getMonth(),
        year: date.getFullYear(),
        riskScore: Math.max(0, Math.min(100, baseRisk + (months - i) * 0.5)),
        layoffRate: Math.max(0, baseLayoff + (months - i) * 0.1),
        stockPerformance: Math.max(0, baseStock + (months - i) * 2),
        hiringTrends: Math.max(0, 100 - (months - i) * 1.5 + Math.random() * 10),
        newsSentiment: Math.max(-1, Math.min(1, Math.sin(i * 0.5) * 0.3 + Math.random() * 0.2)),
        economicIndicator: 50 + Math.sin(i * 0.3) * 10 + Math.random() * 5
      });
    }
    
    return data;
  };

  const timeRanges = {
    '6months': 6,
    '1year': 12,
    '2years': 24
  };

  const historicalData = generateHistoricalData(timeRanges[timeRange]);

  const metrics = [
    { key: 'riskScore', label: 'Risk Score', color: '#ef4444', unit: '' },
    { key: 'layoffRate', label: 'Layoff Rate', color: '#f59e0b', unit: '%' },
    { key: 'stockPerformance', label: 'Stock Performance', color: '#22c55e', unit: '%' },
    { key: 'hiringTrends', label: 'Hiring Index', color: '#0ea5e9', unit: '' },
    { key: 'newsSentiment', label: 'News Sentiment', color: '#d946ef', unit: '' },
    { key: 'economicIndicator', label: 'Economic Health', color: '#64748b', unit: '' }
  ];

  const calculateTrend = (data, metric) => {
    if (data.length < 2) return { trend: 'stable', change: 0 };
    
    const recent = data.slice(-3).reduce((sum, item) => sum + item[metric], 0) / 3;
    const previous = data.slice(-6, -3).reduce((sum, item) => sum + item[metric], 0) / 3;
    
    const change = ((recent - previous) / previous) * 100;
    
    if (change > 5) return { trend: 'increasing', change };
    if (change < -5) return { trend: 'decreasing', change };
    return { trend: 'stable', change };
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'increasing':
        return <TrendingUp className="w-4 h-4 text-success-600" />;
      case 'decreasing':
        return <TrendingDown className="w-4 h-4 text-danger-600" />;
      default:
        return <Activity className="w-4 h-4 text-warning-600" />;
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'increasing':
        return 'text-success-600 bg-success-50';
      case 'decreasing':
        return 'text-danger-600 bg-danger-50';
      default:
        return 'text-warning-600 bg-warning-50';
    }
  };

  const filteredData = historicalData.map(item => {
    const filtered = { date: item.date };
    selectedMetrics.forEach(metric => {
      filtered[metric] = item[metric];
    });
    return filtered;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text">Historical Trend Analysis</h3>
        <div className="flex gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="6months">Last 6 Months</option>
            <option value="1year">Last Year</option>
            <option value="2years">Last 2 Years</option>
          </select>
        </div>
      </div>

      {/* Trend Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {selectedMetrics.map((metricKey) => {
          const metric = metrics.find(m => m.key === metricKey);
          const trend = calculateTrend(historicalData, metricKey);
          const currentValue = historicalData[historicalData.length - 1][metricKey];
          
          return (
            <div className="kpi-card">
              <div className="flex items-center justify-between mb-2">
                <div className="kpi-label">{metric.label}</div>
                {getTrendIcon(trend.trend)}
              </div>
              <div className="kpi-value text-2xl">
                {currentValue.toFixed(1)}{metric.unit}
              </div>
              <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getTrendColor(trend.trend)}`}>
                <Clock className="w-3 h-3" />
                {trend.trend === 'increasing' ? '+' : ''}{trend.change.toFixed(1)}%
              </div>
            </div>
          );
        })}
      </div>

      {/* Metric Selection */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Select Metrics to Display</h4>
        <div className="flex flex-wrap gap-2">
          {metrics.map((metric) => (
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

      {/* Main Trend Chart */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Multi-Metric Trend Analysis</h4>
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
            {selectedMetrics.map((metricKey) => {
              const metric = metrics.find(m => m.key === metricKey);
              return (
                <Line
                  key={metricKey}
                  type="monotone"
                  dataKey={metricKey}
                  stroke={metric.color}
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                  name={metric.label}
                />
              );
            })}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Area Chart for Risk Score */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Risk Score Evolution</h4>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={historicalData}>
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
            <Area
              type="monotone"
              dataKey="riskScore"
              stroke="#ef4444"
              fill="#ef4444"
              fillOpacity={0.3}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Statistical Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Risk Statistics</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-secondary-600">Average Risk Score:</span>
              <span className="font-medium">
                {(historicalData.reduce((sum, item) => sum + item.riskScore, 0) / historicalData.length).toFixed(1)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-secondary-600">Highest Risk Score:</span>
              <span className="font-medium">
                {Math.max(...historicalData.map(item => item.riskScore)).toFixed(1)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-secondary-600">Lowest Risk Score:</span>
              <span className="font-medium">
                {Math.min(...historicalData.map(item => item.riskScore)).toFixed(1)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-secondary-600">Volatility (Std Dev):</span>
              <span className="font-medium">
                {Math.sqrt(
                  historicalData.reduce((sum, item) => {
                    const mean = historicalData.reduce((s, i) => s + i.riskScore, 0) / historicalData.length;
                    return sum + Math.pow(item.riskScore - mean, 2);
                  }, 0) / historicalData.length
                ).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Key Events</h4>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-danger-500 rounded-full mt-2"></div>
              <div>
                <div className="font-medium text-sm">Risk Spike Detected</div>
                <div className="text-xs text-secondary-600">March 2024 - Risk score increased by 15%</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-warning-500 rounded-full mt-2"></div>
              <div>
                <div className="font-medium text-sm">Hiring Slowdown</div>
                <div className="text-xs text-secondary-600">February 2024 - Hiring index dropped 20%</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-success-500 rounded-full mt-2"></div>
              <div>
                <div className="font-medium text-sm">Recovery Period</div>
                <div className="text-xs text-secondary-600">January 2024 - Risk score stabilized</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoricalTrendAnalysis;
