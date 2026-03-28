import React, { useState, useMemo } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from 'recharts';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Activity, Target, Zap, Calendar, Settings } from 'lucide-react';

const RiskScenarios = ({ companyData }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('6months');
  const [selectedFactors, setSelectedFactors] = useState(['economic', 'market', 'company']);
  const [customScenario, setCustomScenario] = useState({
    gdpGrowth: 0,
    marketVolatility: 0,
    companyPerformance: 0,
    regulatoryChanges: 0
  });

  // Generate scenario data
  const generateScenarioData = (months, scenario) => {
    const data = [];
    const now = new Date();
    
    for (let i = months - 1; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      
      let baseRisk = 45;
      let volatility = 10;
      
      switch (scenario) {
        case 'best':
          baseRisk = 25;
          volatility = 5;
          break;
        case 'worst':
          baseRisk = 75;
          volatility = 20;
          break;
        case 'expected':
          baseRisk = 45;
          volatility = 10;
          break;
        case 'custom':
          baseRisk = 45 + customScenario.gdpGrowth * 2 + customScenario.marketVolatility * 3 + customScenario.companyPerformance * 2.5 + customScenario.regulatoryChanges * 4;
          volatility = 10 + Math.abs(customScenario.marketVolatility) * 2;
          break;
      }
      
      const trend = Math.sin(i * 0.3) * volatility;
      const noise = (Math.random() - 0.5) * 5;
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        riskScore: Math.max(0, Math.min(100, baseRisk + trend + noise)),
        confidence: scenario === 'custom' ? 70 : 85,
        layoffProbability: Math.max(0, Math.min(100, (baseRisk + trend + noise) * 0.8)),
        stockImpact: scenario === 'best' ? 15 : scenario === 'worst' ? -25 : scenario === 'custom' ? customScenario.marketVolatility * 5 : -5,
        hiringImpact: scenario === 'best' ? 20 : scenario === 'worst' ? -30 : scenario === 'custom' ? customScenario.companyPerformance * 3 : -10
      });
    }
    
    return data;
  };

  const scenarios = [
    {
      id: 'best',
      name: 'Best Case',
      description: 'Optimistic economic conditions and strong company performance',
      color: '#22c55e',
      probability: 20,
      assumptions: {
        gdpGrowth: '+3%',
        marketVolatility: 'Low',
        companyPerformance: 'Strong',
        regulatoryChanges: 'Favorable'
      }
    },
    {
      id: 'expected',
      name: 'Expected Case',
      description: 'Current trends continue with moderate volatility',
      color: '#0ea5e9',
      probability: 60,
      assumptions: {
        gdpGrowth: '+2%',
        marketVolatility: 'Moderate',
        companyPerformance: 'Stable',
        regulatoryChanges: 'Neutral'
      }
    },
    {
      id: 'worst',
      name: 'Worst Case',
      description: 'Economic downturn with poor company performance',
      color: '#ef4444',
      probability: 20,
      assumptions: {
        gdpGrowth: '-2%',
        marketVolatility: 'High',
        companyPerformance: 'Weak',
        regulatoryChanges: 'Unfavorable'
      }
    }
  ];

  const riskFactors = [
    { id: 'economic', name: 'Economic Factors', weight: 30 },
    { id: 'market', name: 'Market Conditions', weight: 25 },
    { id: 'company', name: 'Company-Specific', weight: 25 },
    { id: 'regulatory', name: 'Regulatory Environment', weight: 20 }
  ];

  const timeframes = {
    '3months': 3,
    '6months': 6,
    '12months': 12,
    '24months': 24
  };

  const scenarioData = useMemo(() => {
    const data = {};
    scenarios.forEach(scenario => {
      data[scenario.id] = generateScenarioData(timeframes[selectedTimeframe], scenario.id);
    });
    data.custom = generateScenarioData(timeframes[selectedTimeframe], 'custom');
    return data;
  }, [selectedTimeframe, customScenario]);

  const getScenarioImpact = (scenarioId) => {
    const data = scenarioData[scenarioId];
    if (!data || data.length === 0) return { startRisk: 0, endRisk: 0, change: 0 };
    
    const startRisk = data[0].riskScore;
    const endRisk = data[data.length - 1].riskScore;
    const change = ((endRisk - startRisk) / startRisk) * 100;
    
    return { startRisk, endRisk, change };
  };

  const getRiskLevel = (score) => {
    if (score >= 70) return { level: 'Critical', color: 'text-critical-600 bg-critical-50' };
    if (score >= 50) return { level: 'High', color: 'text-danger-600 bg-danger-50' };
    if (score >= 30) return { level: 'Medium', color: 'text-warning-600 bg-warning-50' };
    return { level: 'Low', color: 'text-success-600 bg-success-50' };
  };

  const getTrendIcon = (change) => {
    if (change > 5) return <TrendingUp className="w-4 h-4 text-danger-600" />;
    if (change < -5) return <TrendingDown className="w-4 h-4 text-success-600" />;
    return <Activity className="w-4 h-4 text-warning-600" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <Target className="w-5 h-5 text-primary-600" />
          Risk Scenario Modeling
        </h3>
        <div className="flex items-center gap-3">
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="3months">3 Months</option>
            <option value="6months">6 Months</option>
            <option value="12months">12 Months</option>
            <option value="24months">24 Months</option>
          </select>
        </div>
      </div>

      {/* Scenario Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {scenarios.map((scenario) => {
          const impact = getScenarioImpact(scenario.id);
          const riskLevel = getRiskLevel(impact.endRisk);
          
          return (
            <div key={scenario.id} className="kpi-card">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: scenario.color }}></div>
                  <div className="kpi-label">{scenario.name}</div>
                </div>
                <span className="text-xs text-secondary-600">{scenario.probability}%</span>
              </div>
              <div className="kpi-value text-2xl" style={{ color: scenario.color }}>
                {impact.endRisk.toFixed(1)}
              </div>
              <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${riskLevel.color}`}>
                {riskLevel.level}
              </div>
              <div className="flex items-center gap-1 text-sm mt-2">
                {getTrendIcon(impact.change)}
                <span className={impact.change > 0 ? 'text-danger-600' : 'text-success-600'}>
                  {impact.change > 0 ? '+' : ''}{impact.change.toFixed(1)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Scenario Comparison Chart */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Risk Score Projections</h4>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={scenarioData.expected}>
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
            />
            <Legend />
            
            {/* Best Case */}
            <Line
              type="monotone"
              dataKey="riskScore"
              data={scenarioData.best}
              stroke="#22c55e"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              name="Best Case"
            />
            
            {/* Expected Case */}
            <Line
              type="monotone"
              dataKey="riskScore"
              data={scenarioData.expected}
              stroke="#0ea5e9"
              strokeWidth={3}
              dot={{ r: 4 }}
              name="Expected Case"
            />
            
            {/* Worst Case */}
            <Line
              type="monotone"
              dataKey="riskScore"
              data={scenarioData.worst}
              stroke="#ef4444"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              name="Worst Case"
            />
            
            {/* Custom Scenario */}
            {Object.keys(customScenario).some(key => customScenario[key] !== 0) && (
              <Line
                type="monotone"
                dataKey="riskScore"
                data={scenarioData.custom}
                stroke="#d946ef"
                strokeWidth={2}
                strokeDasharray="3 3"
                dot={false}
                name="Custom Scenario"
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Scenario Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {scenarios.map((scenario) => {
          const impact = getScenarioImpact(scenario.id);
          
          return (
            <div key={scenario.id} className="content-card">
              <div className="flex items-center justify-between mb-4">
                <h5 className="font-semibold text-secondary-900 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: scenario.color }}></div>
                  {scenario.name}
                </h5>
                <span className="text-sm text-secondary-600">{scenario.probability}% probability</span>
              </div>
              
              <p className="text-sm text-secondary-600 mb-4">{scenario.description}</p>
              
              <div className="space-y-3">
                <div className="text-sm">
                  <div className="font-medium text-secondary-900 mb-2">Key Assumptions:</div>
                  {Object.entries(scenario.assumptions).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-1">
                      <span className="text-secondary-600 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}:
                      </span>
                      <span className="font-medium">{value}</span>
                    </div>
                  ))}
                </div>
                
                <div className="pt-3 border-t border-secondary-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary-600">Starting Risk:</span>
                    <span className="font-medium">{impact.startRisk.toFixed(1)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary-600">Ending Risk:</span>
                    <span className="font-medium">{impact.endRisk.toFixed(1)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary-600">Change:</span>
                    <span className={`font-medium ${impact.change > 0 ? 'text-danger-600' : 'text-success-600'}`}>
                      {impact.change > 0 ? '+' : ''}{impact.change.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom Scenario Builder */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Custom Scenario Builder</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                GDP Growth Impact
              </label>
              <input
                type="range"
                min="-5"
                max="5"
                step="0.5"
                value={customScenario.gdpGrowth}
                onChange={(e) => setCustomScenario({...customScenario, gdpGrowth: parseFloat(e.target.value)})}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-secondary-600">
                <span>-5%</span>
                <span>{customScenario.gdpGrowth}%</span>
                <span>+5%</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Market Volatility
              </label>
              <input
                type="range"
                min="-10"
                max="10"
                step="1"
                value={customScenario.marketVolatility}
                onChange={(e) => setCustomScenario({...customScenario, marketVolatility: parseFloat(e.target.value)})}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-secondary-600">
                <span>Low</span>
                <span>{customScenario.marketVolatility > 0 ? 'High' : customScenario.marketVolatility < 0 ? 'Low' : 'Normal'}</span>
                <span>High</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Company Performance
              </label>
              <input
                type="range"
                min="-10"
                max="10"
                step="1"
                value={customScenario.companyPerformance}
                onChange={(e) => setCustomScenario({...customScenario, companyPerformance: parseFloat(e.target.value)})}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-secondary-600">
                <span>Poor</span>
                <span>{customScenario.companyPerformance > 0 ? 'Strong' : customScenario.companyPerformance < 0 ? 'Poor' : 'Normal'}</span>
                <span>Strong</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Regulatory Changes
              </label>
              <input
                type="range"
                min="-5"
                max="5"
                step="0.5"
                value={customScenario.regulatoryChanges}
                onChange={(e) => setCustomScenario({...customScenario, regulatoryChanges: parseFloat(e.target.value)})}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-secondary-600">
                <span>Unfavorable</span>
                <span>{customScenario.regulatoryChanges > 0 ? 'Unfavorable' : customScenario.regulatoryChanges < 0 ? 'Favorable' : 'Neutral'}</span>
                <span>Favorable</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Custom Scenario Preview */}
        {Object.keys(customScenario).some(key => customScenario[key] !== 0) && (
          <div className="mt-6 pt-6 border-t border-secondary-200">
            <h5 className="font-semibold text-secondary-900 mb-4">Custom Scenario Preview</h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-d946ef">
                  {scenarioData.custom[scenarioData.custom.length - 1]?.riskScore.toFixed(1) || 'N/A'}
                </div>
                <div className="text-sm text-secondary-600">Risk Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-d946ef">
                  {scenarioData.custom[scenarioData.custom.length - 1]?.layoffProbability.toFixed(1) || 'N/A'}%
                </div>
                <div className="text-sm text-secondary-600">Layoff Probability</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-d946ef">
                  {scenarioData.custom[scenarioData.custom.length - 1]?.stockImpact.toFixed(1) || 'N/A'}%
                </div>
                <div className="text-sm text-secondary-600">Stock Impact</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Risk Factor Sensitivity */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Risk Factor Sensitivity Analysis</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Factor Weights</h5>
            <div className="space-y-2">
              {riskFactors.map((factor) => (
                <div key={factor.id} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                  <span className="text-sm font-medium">{factor.name}</span>
                  <span className="text-sm text-secondary-600">{factor.weight}%</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Sensitivity Insights</h5>
            <div className="space-y-2 text-sm text-secondary-600">
              <p>• Economic factors have the highest impact on risk scores</p>
              <p>• Market volatility can cause rapid risk escalation</p>
              <p>• Company-specific factors provide stability in most scenarios</p>
              <p>• Regulatory changes can create sudden risk shifts</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Strategic Recommendations</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 p-3 bg-success-50 rounded-lg">
            <CheckCircle className="w-5 h-5 text-success-600 mt-1" />
            <div>
              <div className="font-medium text-sm text-success-900">Best Case Strategy</div>
              <div className="text-xs text-success-700">
                Focus on growth opportunities and market expansion
              </div>
            </div>
          </div>
          
          <div className="flex items-start gap-3 p-3 bg-warning-50 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-warning-600 mt-1" />
            <div>
              <div className="font-medium text-sm text-warning-900">Expected Case Strategy</div>
              <div className="text-xs text-warning-700">
                Maintain current operations with moderate risk management
              </div>
            </div>
          </div>
          
          <div className="flex items-start gap-3 p-3 bg-danger-50 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-danger-600 mt-1" />
            <div>
              <div className="font-medium text-sm text-danger-900">Worst Case Strategy</div>
              <div className="text-xs text-danger-700">
                Implement cost-cutting measures and risk mitigation
              </div>
            </div>
          </div>
          
          <div className="flex items-start gap-3 p-3 bg-primary-50 rounded-lg">
            <Zap className="w-5 h-5 text-primary-600 mt-1" />
            <div>
              <div className="font-medium text-sm text-primary-900">Custom Scenario Strategy</div>
              <div className="text-xs text-primary-700">
                Adjust strategy based on specific market conditions
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskScenarios;
