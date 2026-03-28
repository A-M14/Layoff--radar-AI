import React, { useState } from 'react';
import { Zap } from 'lucide-react';

const WhatIfSimulation = () => {
  const [baseAnalysis] = useState({
    company: 'Apple Inc.',
    ticker: 'AAPL',
    risk_score: 45,
    risk_level: 'medium'
  });
  
  const [stockChange, setStockChange] = useState(0);
  const [hiringChange, setHiringChange] = useState(0);
  const [simulationResult, setSimulationResult] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const calculateNewScore = () => {
    const baseScore = baseAnalysis.risk_score;
    const stockAdjustment = Math.abs(stockChange) * 2;
    const hiringAdjustment = hiringChange < -30 ? 30 : hiringChange < -10 ? 20 : hiringChange < 0 ? 10 : 0;
    const adjustment = (stockAdjustment + hiringAdjustment) * 0.5;
    return Math.min(100, Math.max(0, baseScore + adjustment));
  };

  const getRiskLevel = (score) => {
    if (score >= 75) return 'critical';
    if (score >= 50) return 'high';
    if (score >= 30) return 'medium';
    return 'low';
  };

  const runSimulation = () => {
    setIsSimulating(true);
    
    setTimeout(() => {
      const newScore = calculateNewScore();
      const mockResult = {
        original_score: baseAnalysis.risk_score,
        adjusted_score: newScore,
        score_change: newScore - baseAnalysis.risk_score,
        new_risk_level: getRiskLevel(newScore),
        recommendation: newScore > baseAnalysis.risk_score 
          ? 'The simulated changes increase risk. Consider implementing risk mitigation strategies.'
          : 'The simulated changes reduce risk. Continue monitoring market conditions.'
      };
      
      setSimulationResult(mockResult);
      setIsSimulating(false);
    }, 1500);
  };

  const newScore = calculateNewScore();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
          <Zap className="w-6 h-6" />
          What-If Simulation
        </h1>
      </div>

      {/* Base Analysis */}
      <div className="content-card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">📊 Base Analysis</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="kpi-card">
            <div className="kpi-label">Company</div>
            <div className="kpi-value text-lg">{baseAnalysis.company}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Base Risk Score</div>
            <div className="kpi-value">{baseAnalysis.risk_score}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Risk Level</div>
            <div className="kpi-value uppercase">{baseAnalysis.risk_level}</div>
          </div>
        </div>
      </div>

      {/* Simulation Parameters */}
      <div className="content-card">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">⚙️ Simulation Parameters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stock Change (%): {stockChange}%
            </label>
            <input
              type="range"
              min="-50"
              max="50"
              value={stockChange}
              onChange={(e) => setStockChange(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>-50%</span>
              <span>0%</span>
              <span>+50%</span>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hiring Change (%): {hiringChange}%
            </label>
            <input
              type="range"
              min="-100"
              max="100"
              value={hiringChange}
              onChange={(e) => setHiringChange(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>-100%</span>
              <span>0%</span>
              <span>+100%</span>
            </div>
          </div>
        </div>

        <button
          onClick={runSimulation}
          disabled={isSimulating}
          className="btn-primary mt-6"
        >
          {isSimulating ? 'Running Simulation...' : '🔮 Run Simulation'}
        </button>
      </div>

      {/* Live Preview */}
      {(stockChange !== 0 || hiringChange !== 0) && (
        <div className="content-card">
          <h3 className="font-semibold text-gray-900 mb-4">📈 Live Preview</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="kpi-card">
              <div className="kpi-label">Original Score</div>
              <div className="kpi-value">{baseAnalysis.risk_score}</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Simulated Score</div>
              <div className="kpi-value">{newScore}</div>
              <div className={`text-sm font-medium ${newScore > baseAnalysis.risk_score ? 'text-danger' : 'text-success'}`}>
                {newScore > baseAnalysis.risk_score ? '+' : ''}{newScore - baseAnalysis.risk_score}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Simulation Results */}
      {simulationResult && (
        <div className="space-y-6 animate-fade-in">
          <div className="content-card">
            <h3 className="font-semibold text-gray-900 mb-4">🎯 Simulation Results</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="kpi-card">
                <div className="kpi-label">Original Score</div>
                <div className="kpi-value">{simulationResult.original_score}</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Adjusted Score</div>
                <div className="kpi-value">{simulationResult.adjusted_score}</div>
                <div className={`text-sm font-medium ${simulationResult.score_change > 0 ? 'text-danger' : 'text-success'}`}>
                  {simulationResult.score_change > 0 ? '+' : ''}{simulationResult.score_change.toFixed(1)}
                </div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">New Risk Level</div>
                <div className="kpi-value uppercase">{simulationResult.new_risk_level}</div>
              </div>
            </div>
          </div>

          <div className="ai-summary">
            <h3 className="font-semibold text-gray-900 mb-3">💡 Strategic Recommendations</h3>
            <p className="text-gray-700 leading-relaxed">
              {simulationResult.recommendation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WhatIfSimulation;
