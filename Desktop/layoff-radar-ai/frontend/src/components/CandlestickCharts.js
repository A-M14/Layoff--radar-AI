import React, { useState, useMemo } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ComposedChart, Bar, BarChart } from 'recharts';
import { TrendingUp, TrendingDown, Activity, BarChart3, Calendar, Target, AlertTriangle } from 'lucide-react';

const CandlestickCharts = ({ companyData }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('3months');
  const [showRiskOverlay, setShowRiskOverlay] = useState(true);
  const [selectedCompanies, setSelectedCompanies] = useState(['AAPL', 'MSFT', 'GOOGL']);

  // Generate candlestick data
  const generateCandlestickData = (days) => {
    const data = [];
    const now = new Date();
    let basePrice = 150;
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      
      const volatility = 0.02;
      const trend = Math.sin(i * 0.1) * 0.01;
      const noise = (Math.random() - 0.5) * 0.03;
      
      const change = trend + noise;
      const open = basePrice;
      const close = basePrice * (1 + change);
      const high = Math.max(open, close) * (1 + Math.random() * volatility);
      const low = Math.min(open, close) * (1 - Math.random() * volatility);
      
      // Generate risk overlay data
      const riskScore = 30 + Math.sin(i * 0.2) * 20 + Math.random() * 10;
      const volume = Math.floor(Math.random() * 10000000) + 5000000;
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        dateObj: date,
        open: parseFloat(open.toFixed(2)),
        high: parseFloat(high.toFixed(2)),
        low: parseFloat(low.toFixed(2)),
        close: parseFloat(close.toFixed(2)),
        change: parseFloat(((close - open) / open * 100).toFixed(2)),
        riskScore: parseFloat(riskScore.toFixed(1)),
        riskLevel: riskScore > 60 ? 'High' : riskScore > 40 ? 'Medium' : 'Low',
        volume: volume,
        volumeChange: Math.random() > 0.5 ? 1 : -1
      });
      
      basePrice = close;
    }
    
    return data;
  };

  const timeframes = {
    '1week': 7,
    '1month': 30,
    '3months': 90,
    '6months': 180
  };

  const candlestickData = useMemo(() => {
    const data = {};
    selectedCompanies.forEach(symbol => {
      data[symbol] = generateCandlestickData(timeframes[selectedTimeframe]);
    });
    return data;
  }, [selectedTimeframe, selectedCompanies]);

  const availableCompanies = [
    { symbol: 'AAPL', name: 'Apple Inc.', color: '#000000' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', color: '#00A4EF' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', color: '#4285F4' },
    { symbol: 'AMZN', name: 'Amazon Inc.', color: '#FF9900' },
    { symbol: 'TSLA', name: 'Tesla Inc.', color: '#CC0000' },
    { symbol: 'META', name: 'Meta Platforms', color: '#1877F2' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-secondary-200 rounded-lg shadow-lg">
          <p className="font-semibold text-secondary-900 mb-2">{label}</p>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-secondary-600">Open:</span>
              <span className="font-medium">${data.open}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-secondary-600">High:</span>
              <span className="font-medium">${data.high}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-secondary-600">Low:</span>
              <span className="font-medium">${data.low}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-secondary-600">Close:</span>
              <span className="font-medium">${data.close}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-secondary-600">Change:</span>
              <span className={`font-medium ${data.change >= 0 ? 'text-success-600' : 'text-danger-600'}`}>
                {data.change >= 0 ? '+' : ''}{data.change}%
              </span>
            </div>
            {showRiskOverlay && (
              <div className="flex justify-between gap-4 pt-2 border-t border-secondary-200">
                <span className="text-secondary-600">Risk Score:</span>
                <span className={`font-medium ${
                  data.riskLevel === 'High' ? 'text-danger-600' : 
                  data.riskLevel === 'Medium' ? 'text-warning-600' : 'text-success-600'
                }`}>
                  {data.riskScore} ({data.riskLevel})
                </span>
              </div>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  const renderCandlestick = (data, color) => {
    return (
      <ComposedChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis 
          dataKey="date" 
          tick={{ fill: '#6b7280', fontSize: 12 }}
          angle={-45}
          textAnchor="end"
          height={80}
        />
        <YAxis 
          tick={{ fill: '#6b7280', fontSize: 12 }}
          domain={['dataMin', 'dataMax']}
          yAxisId="price"
        />
        <YAxis 
          tick={{ fill: '#6b7280', fontSize: 12 }}
          domain={[0, 100]}
          yAxisId="risk"
          orientation="right"
        />
        <Tooltip content={<CustomTooltip />} />
        
        {/* Candlestick representation using bars */}
        <Bar 
          dataKey="high" 
          fill={color} 
          yAxisId="price"
          opacity={0.8}
        />
        <Bar 
          dataKey="low" 
          fill={color} 
          yAxisId="price"
          opacity={0.3}
        />
        
        {/* Risk overlay */}
        {showRiskOverlay && (
          <Line
            type="monotone"
            dataKey="riskScore"
            stroke="#ef4444"
            strokeWidth={2}
            yAxisId="risk"
            dot={false}
            name="Risk Score"
          />
        )}
        
        {/* Closing price line */}
        <Line
          type="monotone"
          dataKey="close"
          stroke={color}
          strokeWidth={2}
          yAxisId="price"
          dot={false}
          name="Close Price"
        />
      </ComposedChart>
    );
  };

  const getCompanyStats = (symbol) => {
    const data = candlestickData[symbol];
    if (!data || data.length === 0) return {};
    
    const latest = data[data.length - 1];
    const previous = data[data.length - 2];
    const avgRisk = data.reduce((sum, d) => sum + d.riskScore, 0) / data.length;
    
    return {
      currentPrice: latest.close,
      change: latest.change,
      riskScore: latest.riskScore,
      avgRisk: avgRisk,
      volume: latest.volume
    };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary-600" />
          Stock Performance with Risk Overlay
        </h3>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showRiskOverlay}
              onChange={(e) => setShowRiskOverlay(e.target.checked)}
              className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
            />
            <span className="text-sm text-secondary-700">Show Risk Overlay</span>
          </label>
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="1week">1 Week</option>
            <option value="1month">1 Month</option>
            <option value="3months">3 Months</option>
            <option value="6months">6 Months</option>
          </select>
        </div>
      </div>

      {/* Company Selection */}
      <div className="content-card">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-secondary-900">Selected Companies</h4>
        </div>
        <div className="flex flex-wrap gap-2">
          {availableCompanies.map(company => (
            <label key={company.symbol} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedCompanies.includes(company.symbol)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedCompanies([...selectedCompanies, company.symbol]);
                  } else {
                    setSelectedCompanies(selectedCompanies.filter(c => c !== company.symbol));
                  }
                }}
                className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
              />
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: company.color }}></div>
                <span className="text-sm font-medium">{company.symbol}</span>
                <span className="text-xs text-secondary-600">{company.name}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Company Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {selectedCompanies.map(symbol => {
          const stats = getCompanyStats(symbol);
          const company = availableCompanies.find(c => c.symbol === symbol);
          
          return (
            <div key={symbol} className="kpi-card">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: company?.color || '#6b7280' }}></div>
                  <div className="kpi-label">{symbol}</div>
                </div>
                {stats.change >= 0 ? (
                  <TrendingUp className="w-4 h-4 text-success-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-danger-600" />
                )}
              </div>
              <div className="kpi-value text-2xl">${stats.currentPrice?.toFixed(2) || 'N/A'}</div>
              <div className="text-sm">
                <span className={`font-medium ${stats.change >= 0 ? 'text-success-600' : 'text-danger-600'}`}>
                  {stats.change >= 0 ? '+' : ''}{stats.change}%
                </span>
                <span className="text-secondary-600 ml-2">Risk: {stats.riskScore?.toFixed(1) || 'N/A'}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Candlestick Charts */}
      <div className="space-y-6">
        {selectedCompanies.map(symbol => {
          const data = candlestickData[symbol];
          const company = availableCompanies.find(c => c.symbol === symbol);
          
          if (!data || data.length === 0) return null;
          
          return (
            <div key={symbol} className="content-card">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-secondary-900 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: company?.color || '#6b7280' }}></div>
                  {company?.name} ({symbol})
                </h4>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-secondary-600">
                    Current: ${data[data.length - 1].close}
                  </span>
                  <span className={`font-medium ${data[data.length - 1].change >= 0 ? 'text-success-600' : 'text-danger-600'}`}>
                    {data[data.length - 1].change >= 0 ? '+' : ''}{data[data.length - 1].change}%
                  </span>
                </div>
              </div>
              
              <ResponsiveContainer width="100%" height={400}>
                {renderCandlestick(data, company?.color || '#6b7280')}
              </ResponsiveContainer>
            </div>
          );
        })}
      </div>

      {/* Risk Analysis Summary */}
      {showRiskOverlay && (
        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Risk Analysis Summary</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h5 className="font-medium text-secondary-900 mb-3">Risk Score Trends</h5>
              <div className="space-y-2">
                {selectedCompanies.map(symbol => {
                  const data = candlestickData[symbol];
                  if (!data || data.length === 0) return null;
                  
                  const avgRisk = data.reduce((sum, d) => sum + d.riskScore, 0) / data.length;
                  const latestRisk = data[data.length - 1].riskScore;
                  const trend = latestRisk - avgRisk;
                  
                  return (
                    <div key={symbol} className="flex items-center justify-between p-2 bg-secondary-50 rounded">
                      <span className="text-sm font-medium">{symbol}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{latestRisk.toFixed(1)}</span>
                        {trend > 0 ? (
                          <TrendingUp className="w-3 h-3 text-danger-600" />
                        ) : (
                          <TrendingDown className="w-3 h-3 text-success-600" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div>
              <h5 className="font-medium text-secondary-900 mb-3">Risk-Performance Correlation</h5>
              <div className="space-y-2 text-sm text-secondary-600">
                <p>• Higher risk scores generally correlate with negative stock performance</p>
                <p>• Risk spikes often precede significant price movements</p>
                <p>• Companies with stable risk scores show more consistent performance</p>
                <p>• Risk overlay provides early warning signals for potential issues</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Volume Analysis */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Volume Analysis</h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={(selectedCompanies.length > 0 && candlestickData[selectedCompanies[0]]) ? candlestickData[selectedCompanies[0]] : []}>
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
              formatter={(value) => {
                if (value && typeof value === 'number') {
                  return [`${(value / 1000000).toFixed(2)}M`, 'Volume'];
                }
                return ['0M', 'Volume'];
              }}
            />
            <Bar dataKey="volume" fill="#0ea5e9" opacity={0.7} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Trading Signals */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Trading Signals & Risk Alerts</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <h5 className="font-medium text-secondary-900">Recent Signals</h5>
            <div className="space-y-2">
              <div className="flex items-start gap-3 p-3 bg-warning-50 rounded-lg">
                <AlertTriangle className="w-4 h-4 text-warning-600 mt-1" />
                <div>
                  <div className="font-medium text-sm text-warning-900">Risk Spike Detected</div>
                  <div className="text-xs text-warning-700">
                    AAPL risk score increased by 15% in 3 days
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-success-50 rounded-lg">
                <Activity className="w-4 h-4 text-success-600 mt-1" />
                <div>
                  <div className="font-medium text-sm text-success-900">Stabilization Signal</div>
                  <div className="text-xs text-success-700">
                    MSFT risk score stabilized after recent volatility
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <h5 className="font-medium text-secondary-900">Risk Thresholds</h5>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between p-2 bg-danger-50 rounded">
                <span>Critical Risk Level</span>
                <span className="font-medium text-danger-900"> 70</span>
              </div>
              <div className="flex justify-between p-2 bg-warning-50 rounded">
                <span>High Risk Level</span>
                <span className="font-medium text-warning-900">50-70</span>
              </div>
              <div className="flex justify-between p-2 bg-success-50 rounded">
                <span className="text-secondary-600">Low Risk Level</span>
                <span className="font-medium text-success-900">&lt; 30</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandlestickCharts;
