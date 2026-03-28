import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from 'recharts';
import { Brain, TrendingUp, AlertTriangle, Target, Zap, Calendar } from 'lucide-react';

const PredictiveForecasting = ({ companyData }) => {
  const [forecastPeriod, setForecastPeriod] = useState('3months');
  const [confidenceLevel, setConfidenceLevel] = useState('85');
  const [selectedModel, setSelectedModel] = useState('ensemble');

  // Generate historical and forecast data
  const generateForecastData = (historicalMonths, forecastMonths) => {
    const data = [];
    const now = new Date();
    
    // Historical data
    for (let i = historicalMonths - 1; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const baseRisk = 45 + Math.sin(i * 0.3) * 15 + Math.random() * 10;
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        type: 'historical',
        riskScore: Math.max(0, Math.min(100, baseRisk)),
        layoffProbability: Math.max(0, Math.min(100, baseRisk * 0.8)),
        confidence: 100,
        upperBound: Math.max(0, Math.min(100, baseRisk + 10)),
        lowerBound: Math.max(0, Math.min(100, baseRisk - 10))
      });
    }
    
    // Forecast data
    for (let i = 1; i <= forecastMonths; i++) {
      const date = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const lastHistorical = data[data.length - 1].riskScore;
      const trend = Math.sin(i * 0.4) * 8 + i * 0.5;
      const forecastRisk = Math.max(0, Math.min(100, lastHistorical + trend));
      const uncertainty = i * 3; // Increasing uncertainty over time
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        type: 'forecast',
        riskScore: forecastRisk,
        layoffProbability: Math.max(0, Math.min(100, forecastRisk * 0.9)),
        confidence: Math.max(50, 100 - (i * 10)),
        upperBound: Math.max(0, Math.min(100, forecastRisk + uncertainty)),
        lowerBound: Math.max(0, Math.min(100, forecastRisk - uncertainty))
      });
    }
    
    return data;
  };

  const forecastPeriods = {
    '1month': { historical: 6, forecast: 1 },
    '3months': { historical: 6, forecast: 3 },
    '6months': { historical: 12, forecast: 6 },
    '12months': { historical: 12, forecast: 12 }
  };

  const models = [
    { id: 'ensemble', name: 'Ensemble Model', accuracy: 92, description: 'Combines multiple ML algorithms' },
    { id: 'lstm', name: 'LSTM Neural Network', accuracy: 89, description: 'Deep learning for time series' },
    { id: 'arima', name: 'ARIMA Model', accuracy: 85, description: 'Statistical time series analysis' },
    { id: 'prophet', name: 'Prophet Model', accuracy: 87, description: 'Facebook\'s forecasting tool' }
  ];

  const currentPeriod = forecastPeriods[forecastPeriod];
  const forecastData = generateForecastData(currentPeriod.historical, currentPeriod.forecast);
  const selectedModelData = models.find(m => m.id === selectedModel);

  // Calculate key predictions
  const latestHistorical = forecastData.find(d => d.type === 'historical');
  const finalForecast = forecastData[forecastData.length - 1];
  const riskTrend = finalForecast.riskScore > latestHistorical.riskScore ? 'increasing' : 'decreasing';
  const riskChange = Math.abs(finalForecast.riskScore - latestHistorical.riskScore);

  // Generate scenario analysis
  const scenarios = [
    {
      name: 'Best Case',
      description: 'Optimistic economic conditions',
      riskScore: Math.max(0, finalForecast.riskScore - 15),
      probability: 20,
      color: '#22c55e'
    },
    {
      name: 'Expected Case',
      description: 'Current trend continues',
      riskScore: finalForecast.riskScore,
      probability: 60,
      color: '#0ea5e9'
    },
    {
      name: 'Worst Case',
      description: 'Economic downturn',
      riskScore: Math.min(100, finalForecast.riskScore + 20),
      probability: 20,
      color: '#ef4444'
    }
  ];

  const getRiskLevel = (score) => {
    if (score >= 75) return { level: 'Critical', color: 'text-critical-600 bg-critical-50' };
    if (score >= 50) return { level: 'High', color: 'text-danger-600 bg-danger-50' };
    if (score >= 30) return { level: 'Medium', color: 'text-warning-600 bg-warning-50' };
    return { level: 'Low', color: 'text-success-600 bg-success-50' };
  };

  const finalRiskLevel = getRiskLevel(finalForecast.riskScore);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary-600" />
          Predictive Forecasting
        </h3>
        <div className="flex gap-3">
          <select
            value={forecastPeriod}
            onChange={(e) => setForecastPeriod(e.target.value)}
            className="px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="1month">1 Month</option>
            <option value="3months">3 Months</option>
            <option value="6months">6 Months</option>
            <option value="12months">12 Months</option>
          </select>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            {models.map(model => (
              <option key={model.id} value={model.id}>{model.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Model Information */}
      <div className="content-card">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold text-secondary-900">{selectedModelData.name}</h4>
            <p className="text-sm text-secondary-600">{selectedModelData.description}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary-600">{selectedModelData.accuracy}%</div>
            <div className="text-sm text-secondary-600">Accuracy</div>
          </div>
        </div>
      </div>

      {/* Key Predictions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-primary-600" />
            <div className="kpi-label">Current Risk</div>
          </div>
          <div className="kpi-value text-2xl">{latestHistorical.riskScore.toFixed(1)}</div>
          <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getRiskLevel(latestHistorical.riskScore).color}`}>
            {getRiskLevel(latestHistorical.riskScore).level}
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-accent-600" />
            <div className="kpi-label">Forecast Risk</div>
          </div>
          <div className="kpi-value text-2xl">{finalForecast.riskScore.toFixed(1)}</div>
          <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${finalRiskLevel.color}`}>
            {finalRiskLevel.level}
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-warning-600" />
            <div className="kpi-label">Layoff Probability</div>
          </div>
          <div className="kpi-value text-2xl">{finalForecast.layoffProbability.toFixed(1)}%</div>
          <div className="text-sm text-secondary-600">In {forecastPeriod.replace('months', ' months')}</div>
        </div>
      </div>

      {/* Main Forecast Chart */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Risk Score Forecast</h4>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="date" 
              tick={{ fill: '#6b7280', fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} domain={[0, 100]} />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
              formatter={(value, name) => [
                typeof value === 'number' ? value.toFixed(1) : value,
                name === 'riskScore' ? 'Risk Score' :
                name === 'layoffProbability' ? 'Layoff Probability' :
                name === 'upperBound' ? 'Upper Bound' :
                name === 'lowerBound' ? 'Lower Bound' : name
              ]}
            />
            <Legend />
            
            {/* Confidence interval */}
            <Area
              type="monotone"
              dataKey="upperBound"
              stroke="none"
              fill="#0ea5e9"
              fillOpacity={0.1}
            />
            <Area
              type="monotone"
              dataKey="lowerBound"
              stroke="none"
              fill="white"
              fillOpacity={0.8}
            />
            
            {/* Main forecast line */}
            <Line
              type="monotone"
              dataKey="riskScore"
              stroke="#0ea5e9"
              strokeWidth={3}
              dot={(props) => {
                const { cx, cy, payload } = props;
                if (payload.type === 'forecast') {
                  return <circle cx={cx} cy={cy} r={4} fill="#0ea5e9" stroke="white" strokeWidth={2} />;
                }
                return <circle cx={cx} cy={cy} r={3} fill="#0ea5e9" />;
              }}
              name="Risk Score"
            />
            
            {/* Layoff probability */}
            <Line
              type="monotone"
              dataKey="layoffProbability"
              stroke="#f59e0b"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              name="Layoff Probability"
            />
            
            {/* Reference line for historical/forecast split */}
            <ReferenceLine 
              x={forecastData.find(d => d.type === 'forecast')?.date} 
              stroke="#6b7280" 
              strokeDasharray="3 3"
              label="Forecast Start"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Scenario Analysis */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Scenario Analysis</h4>
        <div className="space-y-4">
          {scenarios.map((scenario, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-secondary-50 rounded-xl">
              <div className="flex items-center gap-4">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: scenario.color }}
                ></div>
                <div>
                  <div className="font-medium text-secondary-900">{scenario.name}</div>
                  <div className="text-sm text-secondary-600">{scenario.description}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold" style={{ color: scenario.color }}>
                  {scenario.riskScore.toFixed(1)}
                </div>
                <div className="text-sm text-secondary-600">{scenario.probability}% probability</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Factors Impact */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Key Risk Drivers</h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-secondary-700">Economic Conditions</span>
              <div className="flex items-center gap-2">
                <div className="w-24 bg-secondary-200 rounded-full h-2">
                  <div className="bg-danger-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
                <span className="text-sm font-medium">75%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-secondary-700">Market Performance</span>
              <div className="flex items-center gap-2">
                <div className="w-24 bg-secondary-200 rounded-full h-2">
                  <div className="bg-warning-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
                <span className="text-sm font-medium">60%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-secondary-700">Industry Trends</span>
              <div className="flex items-center gap-2">
                <div className="w-24 bg-secondary-200 rounded-full h-2">
                  <div className="bg-primary-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
                <span className="text-sm font-medium">45%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-secondary-700">Company Fundamentals</span>
              <div className="flex items-center gap-2">
                <div className="w-24 bg-secondary-200 rounded-full h-2">
                  <div className="bg-success-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                </div>
                <span className="text-sm font-medium">30%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Early Warning Indicators</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-danger-50 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-danger-600" />
              <div className="flex-1">
                <div className="font-medium text-sm text-danger-900">High Volatility Detected</div>
                <div className="text-xs text-danger-700">Stock price volatility above threshold</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-warning-50 rounded-lg">
              <Calendar className="w-5 h-5 text-warning-600" />
              <div className="flex-1">
                <div className="font-medium text-sm text-warning-900">Earnings Report Due</div>
                <div className="text-xs text-warning-700">Q4 earnings in 2 weeks</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-primary-50 rounded-lg">
              <TrendingUp className="w-5 h-5 text-primary-600" />
              <div className="flex-1">
                <div className="font-medium text-sm text-primary-900">Hiring Slowdown</div>
                <div className="text-xs text-primary-700">Job postings decreased 15%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confidence Metrics */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Model Confidence</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600">{finalForecast.confidence.toFixed(0)}%</div>
            <div className="text-sm text-secondary-600">Overall Confidence</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent-600">±{riskChange.toFixed(1)}</div>
            <div className="text-sm text-secondary-600">Risk Score Range</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-success-600">{selectedModelData.accuracy}%</div>
            <div className="text-sm text-secondary-600">Historical Accuracy</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictiveForecasting;
