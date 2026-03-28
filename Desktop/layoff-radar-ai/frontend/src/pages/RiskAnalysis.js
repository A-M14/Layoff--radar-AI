import React, { useState } from 'react';
import { Search, TrendingUp, AlertTriangle, Building2, BarChart3 } from 'lucide-react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import KPICard from '../components/KPICard';
import AISummary from '../components/AISummary';
import RiskFactorBreakdown from '../components/RiskFactorBreakdown';
import RiskTrendChart from '../components/RiskTrendChart';
import DetailedAnalysis from '../components/DetailedAnalysis';
import { layoffService } from '../services/layoffService';

const RiskAnalysis = () => {
  const [companyName, setCompanyName] = useState('');
  const [ticker, setTicker] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!companyName || !ticker) {
      alert('Please enter both company name and ticker');
      return;
    }

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const result = await layoffService.analyzeCompany(companyName, ticker);
      setAnalysisResult(result);
    } catch (error) {
      console.error('Analysis failed:', error);
      alert('Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
          <Building2 className="w-6 h-6" />
          Company Risk Analysis
        </h1>
      </div>

      {/* Input Section */}
      <div className="content-card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company Name
            </label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g., Apple Inc."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stock Ticker
            </label>
            <input
              type="text"
              value={ticker}
              onChange={(e) => setTicker(e.target.value.toUpperCase())}
              placeholder="e.g., AAPL"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>
        
        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing}
          className="btn-primary mt-6 flex items-center gap-2"
        >
          {isAnalyzing ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Analyzing...
            </>
          ) : (
            <>
              <Search className="w-4 h-4" />
              Analyze Risk
            </>
          )}
        </button>
      </div>

      {/* Results Section */}
      {analysisResult && (
        <div className="space-y-8 animate-fade-in">
          {/* KPI Cards */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Risk Metrics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <KPICard
                label="Risk Score"
                value={analysisResult.riskAnalysis.overall_risk_score}
                suffix="/100"
                riskLevel={analysisResult.riskAnalysis.risk_level}
              />
              <KPICard
                label="Risk Level"
                value={analysisResult.riskAnalysis.risk_level.toUpperCase()}
                riskLevel={analysisResult.riskAnalysis.risk_level}
              />
              <KPICard
                label="Timeline"
                value={analysisResult.riskAnalysis.time_prediction}
              />
              <KPICard
                label="Analysis ID"
                value="ABC12345"
                small
              />
            </div>
          </div>

          {/* AI Summary */}
          <AISummary riskAnalysis={analysisResult.riskAnalysis} />

          {/* Risk Factor Breakdown */}
          <RiskFactorBreakdown breakdown={analysisResult.riskAnalysis.breakdown} />

          {/* Charts and Detailed Analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <RiskTrendChart riskScore={analysisResult.riskAnalysis.overall_risk_score} />
            </div>
            <div className="lg:col-span-2">
              <DetailedAnalysis rawData={analysisResult.rawData} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskAnalysis;
