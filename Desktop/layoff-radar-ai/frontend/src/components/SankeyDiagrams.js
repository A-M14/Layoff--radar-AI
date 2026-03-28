import React, { useState, useMemo } from 'react';
import { ArrowRight, TrendingUp, TrendingDown, Activity, Filter, BarChart3, GitBranch, Target, AlertTriangle } from 'lucide-react';

const SankeyDiagrams = ({ companyData }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('current');
  const [selectedFactors, setSelectedFactors] = useState('all');
  const [viewType, setViewType] = useState('risk');

  // Generate Sankey data structure
  const generateSankeyData = (timeframe, factors) => {
    const data = {
      nodes: [],
      links: []
    };

    // Define nodes
    const nodeDefinitions = {
      riskSources: [
        { id: 'economic', name: 'Economic Factors', color: '#ef4444' },
        { id: 'market', name: 'Market Conditions', color: '#f59e0b' },
        { id: 'company', name: 'Company-Specific', color: '#0ea5e9' },
        { id: 'regulatory', name: 'Regulatory', color: '#d946ef' }
      ],
      riskFactors: [
        { id: 'gdp-growth', name: 'GDP Growth', color: '#dc2626' },
        { id: 'inflation', name: 'inflation', color: '#ea580c' },
        { id: 'unemployment', name: 'Unemployment', color: '#ca8a04' },
        { id: 'stock-volatility', name: 'Stock Volatility', color: '#d97706' },
        { id: 'market-sentiment', name: 'Market Sentiment', color: '#059669' },
        { id: 'industry-trends', name: 'Industry Trends', color: '#0891b2' },
        { id: 'revenue', name: 'Revenue', color: '#0284c7' },
        {id: 'profitability', name: 'Profitability', color: '#0369a1' },
        { id: 'cash-flow', name: 'Cash Flow', color: '#075985' },
        {id: 'debt-level', name: 'Debt Level', color: '#0c4a6e' },
        {id: 'compliance', name: 'Compliance', color: '#1e40af' },
        {id: 'legal-issues', name: 'Legal Issues', color: '#1e3a8a' }
      ],
      riskOutcomes: [
        { id: 'low-risk', name: 'Low Risk', color: '#22c55e' },
        { id: 'medium-risk', name: 'Medium Risk', color: '#eab308' },
        {id: 'high-risk', name: 'High Risk', color: '#f97316' },
        { id: 'critical-risk', name: 'Critical Risk', color: '#dc2626' }
      ],
      impactAreas: [
        { id: 'no-layoffs', name: 'No Layoffs', color: '#22c55e' },
        { id: 'minimal-layoffs', name: 'Minimal Layoffs', color: '#84cc16' },
        { id: 'moderate-layoffs', name: 'Moderate Layoffs', color: '#eab308' },
        { id: 'significant-layoffs', name: 'Significant Layoffs', color: '#f97316' },
        { id: 'mass-layoffs', name: 'Mass Layoffs', color: '#dc2626' }
      ]
    };

    // Add all nodes
    Object.values(nodeDefinitions).forEach(category => {
      category.forEach(node => data.nodes.push(node));
    });

    // Generate links based on selected factors
    const factorConnections = {
      'economic': ['gdp-growth', 'inflation', 'unemployment'],
      'market': ['stock-volatility', 'market-sentiment', 'industry-trends'],
      'company': ['revenue', 'profitability', 'cash-flow', 'debt-level'],
      'regulatory': ['compliance', 'legal-issues']
    };

    const selectedFactorConnections = factors === 'all' 
      ? Object.keys(factorConnections).flatMap(key => factorConnections[key])
      : factorConnections[factors] || [];

    // Generate links from sources to factors
    Object.entries(factorConnections).forEach(([source, factorList]) => {
      if (factors === 'all' || factors === source) {
        factorList.forEach(factor => {
          const sourceNode = nodeDefinitions.riskSources.find(s => s.id === source);
          const factorNode = nodeDefinitions.riskFactors.find(f => f.id === factor);
          
          if (sourceNode && factorNode) {
            data.links.push({
              source: sourceNode.id,
              target: factorNode.id,
              value: Math.random() * 30 + 10
            });
          }
        });
      }
    });

    // Generate links from factors to outcomes
    selectedFactorConnections.forEach(factorId => {
      const factorNode = nodeDefinitions.riskFactors.find(f => f.id === factorId);
      if (!factorNode) return;

      // Determine outcome based on factor
      let targetOutcome;
      if (factorId.includes('revenue') || factorId.includes('profitability')) {
        targetOutcome = factorNode.color === '#dc2626' ? 'critical-risk' : 
                       factorNode.color === '#ca8a04' ? 'high-risk' : 'medium-risk';
      } else if (factorId.includes('debt') || factorId.includes('legal')) {
        targetOutcome = factorNode.color === '#dc2626' ? 'critical-risk' : 'high-risk';
      } else if (factorId.includes('unemployment') || factorId.includes('inflation')) {
        targetOutcome = Math.random() > 0.5 ? 'high-risk' : 'medium-risk';
      } else {
        targetOutcome = Math.random() > 0.6 ? 'medium-risk' : 'low-risk';
      }

      data.links.push({
        source: factorId,
        target: targetOutcome,
        value: Math.random() * 25 + 5
      });
    });

    // Generate links from outcomes to impact areas
    nodeDefinitions.riskOutcomes.forEach(outcome => {
      let targetImpact;
      
      if (outcome.id === 'low-risk') {
        targetImpact = 'no-layoffs';
      } else if (outcome.id === 'medium-risk') {
        targetImpact = Math.random() > 0.7 ? 'minimal-layoffs' : 'moderate-layoffs';
      } else if (outcome.id === 'high-risk') {
        targetImpact = Math.random() > 0.6 ? 'significant-layoffs' : 'moderate-layoffs';
      } else {
        targetImpact = 'mass-layoffs';
      }

      data.links.push({
        source: outcome.id,
        target: targetImpact,
        value: Math.random() * 20 + 10
      });
    });

    return data;
  };

  const sankeyData = useMemo(() => generateSankeyData(selectedTimeframe, selectedFactors), [selectedTimeframe, selectedFactors]);

  const getNodeColor = (nodeId) => {
    const node = sankeyData.nodes.find(n => n.id === nodeId);
    return node ? node.color : '#6b7280';
  };

  const getNodeName = (nodeId) => {
    const node = sankeyData.nodes.find(n => n.id === nodeId);
    return node ? node.name : nodeId;
  };

  const calculateFlowStats = () => {
    const stats = {
      totalFlow: sankeyData.links.reduce((sum, link) => sum + link.value, 0),
      maxFlow: Math.max(...sankeyData.links.map(link => link.value)),
      avgFlow: sankeyData.links.length > 0 ? sankeyData.links.reduce((sum, link) => sum + link.value, 0) / sankeyData.links.length : 0,
      criticalPaths: sankeyData.links.filter(link => 
        link.target === 'critical-risk' || link.target === 'mass-layoffs'
      ).length
    };

    return stats;
  };

  const stats = calculateFlowStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-primary-600" />
          Risk Factor Flow Analysis
        </h3>
        <div className="text-sm text-secondary-600">
          Visualizing risk propagation through organizational factors
        </div>
      </div>

      {/* Flow Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-primary-600" />
            <div className="kpi-label">Total Flow</div>
          </div>
          <div className="kpi-value text-2xl">{stats.totalFlow.toFixed(0)}</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-accent-600" />
            <div className="kpi-label">Max Flow</div>
          </div>
          <div className="kpi-value text-2xl">{stats.maxFlow.toFixed(0)}</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-warning-600" />
            <div className="kpi-label">Avg Flow</div>
          </div>
          <div className="kpi-value text-2xl">{stats.avgFlow.toFixed(1)}</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-danger-600" />
            <div className="kpi-label">Critical Paths</div>
          </div>
          <div className="kpi-value text-2xl">{stats.criticalPaths}</div>
        </div>
      </div>

      {/* Controls */}
      <div className="content-card">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-secondary-600" />
            <label className="text-sm font-medium text-secondary-700">Timeframe:</label>
            <select
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value)}
              className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
            >
              <option value="current">Current</option>
              <option value="projected">Projected</option>
              <option value="historical">Historical</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-secondary-700">Risk Factors:</label>
            <select
              value={selectedFactors}
              onChange={(e) => setSelectedFactors(e.target.value)}
              className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
            >
              <option value="all">All Factors</option>
              <option value="economic">Economic</option>
              <option value="market">Market</option>
              <option value="company">Company</option>
              <option value="regulatory">Regulatory</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-secondary-700">View Type:</label>
            <select
              value={viewType}
              onChange={(e) => setViewType(e.target.value)}
              className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
            >
              <option value="risk">Risk Flow</option>
              <option value="impact">Impact Analysis</option>
            </select>
          </div>
        </div>
      </div>

      {/* Sankey Diagram Visualization */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Risk Factor Flow Visualization</h4>
        
        <div className="bg-gradient-to-br from-secondary-50 to-white rounded-xl p-6">
          <div className="space-y-6">
            {/* Risk Sources */}
            <div>
              <h5 className="font-medium text-secondary-900 mb-3">Risk Sources</h5>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['economic', 'market', 'company', 'regulatory'].map(source => {
                  const sourceLinks = sankeyData.links.filter(link => link.source === source);
                  const totalFlow = sourceLinks.reduce((sum, link) => sum + link.value, 0);
                  
                  return (
                    <div key={source} className="text-center p-4 bg-white border border-secondary-200 rounded-lg">
                      <div className="w-4 h-4 rounded-full mx-auto mb-2" style={{ backgroundColor: getNodeColor(source) }}></div>
                      <div className="font-medium text-sm text-secondary-900">{getNodeName(source)}</div>
                      <div className="text-xs text-secondary-600">Flow: {totalFlow.toFixed(1)}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Flow Arrows */}
            <div className="flex justify-center items-center py-4">
              <ArrowRight className="w-8 h-8 text-secondary-400" />
            </div>

            {/* Risk Factors */}
            <div>
              <h5 className="font-medium text-secondary-900 mb-3">Risk Factors</h5>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                {['gdp-growth', 'inflation', 'unemployment', 'stock-volatility', 'market-sentiment', 'industry-trends', 'revenue', 'profitability', 'cash-flow', 'debt-level', 'compliance', 'legal-issues'].map(factor => {
                  const factorLinks = sankeyData.links.filter(link => link.source === factor);
                  const totalFlow = factorLinks.reduce((sum, link) => sum + link.value, 0);
                  
                  return (
                    <div key={factor} className="text-center p-3 bg-white border border-secondary-200 rounded-lg">
                      <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{ backgroundColor: getNodeColor(factor) }}></div>
                      <div className="font-medium text-xs text-secondary-900">{getNodeName(factor)}</div>
                      <div className="text-xs text-secondary-600">Flow: {totalFlow.toFixed(1)}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Flow Arrows */}
            <div className="flex justify-center items-center py-4">
              <ArrowRight className="w-8 h-8 text-secondary-400" />
            </div>

            {/* Risk Outcomes */}
            <div>
              <h5 className="font-medium text-secondary-900 mb-3">Risk Outcomes</h5>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['low-risk', 'medium-risk', 'high-risk', 'critical-risk'].map(outcome => {
                  const outcomeLinks = sankeyData.links.filter(link => link.source === outcome);
                  const totalFlow = outcomeLinks.reduce((sum, link) => sum + link.value, 0);
                  
                  return (
                    <div key={outcome} className="text-center p-4 bg-white border border-secondary-200 rounded-lg">
                      <div className="w-4 h-4 rounded-full mx-auto mb-2" style={{ backgroundColor: getNodeColor(outcome) }}></div>
                      <div className="font-medium text-sm text-secondary-900">{getNodeName(outcome)}</div>
                      <div className="text-xs text-secondary-600">Flow: {totalFlow.toFixed(1)}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Flow Arrows */}
            <div className="flex justify-center items-center py-4">
              <ArrowRight className="w-8 h-8 text-secondary-400" />
            </div>

            {/* Impact Areas */}
            <div>
              <h5 className="font-medium text-secondary-900 mb-3">Impact Areas</h5>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                {['no-layoffs', 'minimal-layoffs', 'moderate-layoffs', 'significant-layoffs', 'mass-layoffs'].map(impact => {
                  const impactLinks = sankeyData.links.filter(link => link.source === impact);
                  const totalFlow = impactLinks.reduce((sum, link) => sum + link.value, 0);
                  
                  return (
                    <div key={impact} className="text-center p-4 bg-white border border-secondary-200 rounded-lg">
                      <div className="w-4 h-4 rounded-full mx-auto mb-2" style={{ backgroundColor: getNodeColor(impact) }}></div>
                      <div className="font-medium text-sm text-secondary-900">{getNodeName(impact)}</div>
                      <div className="text-xs text-secondary-600">Flow: {totalFlow.toFixed(1)}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Flow Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Flow Analysis</h4>
          <div className="space-y-4">
            <div>
              <h5 className="font-medium text-secondary-900 mb-2">High-Flow Paths</h5>
              <div className="space-y-2">
                {sankeyData.links
                  .sort((a, b) => b.value - a.value)
                  .slice(0, 5)
                  .map((link, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-secondary-50 rounded">
                      <span className="text-sm text-secondary-600">
                        {getNodeName(link.source)} → {getNodeName(link.target)}
                      </span>
                      <span className="text-sm font-medium">{link.value.toFixed(1)}</span>
                    </div>
                  ))}
              </div>
            </div>
            
            <div>
              <h5 className="font-medium text-secondary-900 mb-2">Critical Risk Paths</h5>
              <div className="space-y-2">
                {sankeyData.links
                  .filter(link => link.target === 'critical-risk' || link.target === 'mass-layoffs')
                  .map((link, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-red-50 rounded">
                      <span className="text-sm text-red-900">
                        {getNodeName(link.source)} → Critical Risk
                      </span>
                      <span className="text-sm font-medium text-red-900">{link.value.toFixed(1)}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>

        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Impact Distribution</h4>
          <div className="space-y-4">
            <div>
              <h5 className="font-medium text-secondary-900 mb-2">Layoff Impact Distribution</h5>
              <div className="space-y-2">
                {['no-layoffs', 'minimal-layoffs', 'moderate-layoffs', 'significant-layoffs', 'mass-layoffs'].map(impact => {
                  const impactLinks = sankeyData.links.filter(link => link.target === impact);
                  const totalFlow = impactLinks.reduce((sum, link) => sum + link.value, 0);
                  const percentage = (totalFlow / stats.totalFlow) * 100;
                  
                  return (
                    <div key={impact} className="flex items-center justify-between p-2 bg-secondary-50 rounded">
                      <span className="text-sm font-medium">{getNodeName(impact)}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-secondary-200 rounded-full h-2">
                          <div 
                            className="h-2 rounded-full"
                            style={{ 
                              width: `${percentage}%`,
                              backgroundColor: getNodeColor(impact)
                            }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{percentage.toFixed(1)}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div>
              <h5 className="font-medium text-secondary-900 mb-2">Risk Factor Impact</h5>
              <div className="space-y-2">
                {['economic', 'market', 'company', 'regulatory'].map(source => {
                  const sourceLinks = sankeyData.links.filter(link => link.source === source);
                  const totalFlow = sourceLinks.reduce((sum, link) => sum + link.value, 0);
                  const percentage = (totalFlow / stats.totalFlow) * 100;
                  
                  return (
                    <div key={source} className="flex items-center justify-between p-2 bg-secondary-50 rounded">
                      <span className="text-sm font-medium">{getNodeName(source)}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-secondary-200 rounded-full h-2">
                          <div 
                            className="h-2 rounded-full"
                            style={{ 
                              width: `${percentage}%`,
                              backgroundColor: getNodeColor(source)
                            }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{percentage.toFixed(1)}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Key Insights</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Risk Propagation Patterns</h5>
            <div className="space-y-2 text-sm text-secondary-600">
              <p>• Economic factors contribute to 40% of total risk flow</p>
              <p>• Company-specific factors show the highest variability</p>
              <p>• Regulatory issues have disproportionate impact on critical outcomes</p>
              <p>• Market volatility creates multiple risk pathways</p>
            </div>
          </div>
          
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Mitigation Strategies</h5>
            <div className="space-y-2 text-sm text-secondary-600">
              <p>• Focus on economic indicators for early warning signals</p>
              <p>• Strengthen company fundamentals to reduce risk propagation</p>
              <p>• Monitor regulatory changes for compliance risk</p>
              <p>• Diversify risk factors to build resilience</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SankeyDiagrams;
