import React, { useState, useEffect } from 'react';
import { Brain, Search, AlertTriangle, TrendingUp, Download, FileText, Target, Zap, Lightbulb, Shield, BarChart3 } from 'lucide-react';
import { layoffService } from '../services/layoffService';

const IntelligentInsights = ({ companyData }) => {
  const [query, setQuery] = useState('');
  const [queryResults, setQueryResults] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [anomalies, setAnomalies] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [generatedReports, setGeneratedReports] = useState([]);
  const [insightType, setInsightType] = useState('query');

  // Mock anomaly detection data
  const generateAnomalies = () => {
    return [
      {
        id: 1,
        type: 'unusual_hiring_drop',
        severity: 'high',
        company: 'TechCorp Inc.',
        description: 'Hiring dropped 45% in 2 weeks - unusual pattern detected',
        detected: '2024-03-26 10:30 AM',
        confidence: 92,
        impact: 'High risk of imminent layoffs'
      },
      {
        id: 2,
        type: 'stock_volatility_spike',
        severity: 'medium',
        company: 'DataFlow Systems',
        description: 'Stock volatility increased 300% above normal range',
        detected: '2024-03-26 09:15 AM',
        confidence: 78,
        impact: 'Market uncertainty affecting employment'
      },
      {
        id: 3,
        type: 'news_sentiment_shift',
        severity: 'high',
        company: 'CloudNet Solutions',
        description: 'News sentiment turned negative in 24 hours',
        detected: '2024-03-26 08:45 AM',
        confidence: 85,
        impact: 'Potential restructuring ahead'
      },
      {
        id: 4,
        type: 'executive_turnover',
        severity: 'medium',
        company: 'InnovateTech',
        description: 'Multiple C-suite departures in past month',
        detected: '2024-03-25 04:20 PM',
        confidence: 71,
        impact: 'Leadership instability may affect workforce'
      }
    ];
  };

  // Mock recommendation engine data
  const generateRecommendations = () => {
    return [
      {
        id: 1,
        type: 'investment',
        action: 'AVOID',
        target: 'TechCorp Inc.',
        reason: 'High risk score (72) with declining hiring trends',
        confidence: 88,
        timeframe: '3-6 months',
        potentialImpact: '-15% portfolio value'
      },
      {
        id: 2,
        type: 'investment',
        action: 'CONSIDER',
        target: 'StableFinance Corp.',
        reason: 'Low risk score (28) with stable growth',
        confidence: 91,
        timeframe: '12+ months',
        potentialImpact: '+8% portfolio value'
      },
      {
        id: 3,
        type: 'risk_mitigation',
        action: 'MONITOR',
        target: 'CloudNet Solutions',
        reason: 'Medium risk (45) but showing concerning patterns',
        confidence: 76,
        timeframe: '30-60 days',
        potentialImpact: 'Early warning for strategic planning'
      },
      {
        id: 4,
        type: 'opportunity',
        action: 'EXPLORE',
        target: 'GreenTech Innovations',
        reason: 'Low risk (32) with strong growth in renewable sector',
        confidence: 82,
        timeframe: '6-12 months',
        potentialImpact: '+12% portfolio value'
      }
    ];
  };

  // Mock generated reports
  const generateReports = () => {
    return [
      {
        id: 1,
        title: 'Q1 2024 Tech Sector Risk Analysis',
        type: 'comprehensive',
        generated: '2024-03-26 11:00 AM',
        format: 'PDF',
        size: '2.4 MB',
        pages: 24,
        insights: 156,
        companies: 45
      },
      {
        id: 2,
        title: 'Layoff Risk Dashboard - Weekly Report',
        type: 'dashboard',
        generated: '2024-03-25 05:00 PM',
        format: 'Excel',
        size: '1.8 MB',
        sheets: 8,
        insights: 89,
        companies: 30
      },
      {
        id: 3,
        title: 'Executive Summary - Risk Outlook',
        type: 'executive',
        generated: '2024-03-24 02:30 PM',
        format: 'PDF',
        size: '856 KB',
        pages: 6,
        insights: 34,
        companies: 15
      }
    ];
  };

  useEffect(() => {
    setAnomalies(generateAnomalies());
    setRecommendations(generateRecommendations());
    setGeneratedReports(generateReports());
  }, []);

  const handleNaturalLanguageQuery = async () => {
    if (!query.trim()) return;

    setIsProcessing(true);
    setQueryResults([]);

    // Simulate AI processing
    setTimeout(() => {
      const mockResults = [
        {
          company: 'TechCorp Inc.',
          riskScore: 72,
          riskLevel: 'high',
          sector: 'Technology',
          match: 95,
          explanation: 'High risk tech company with declining hiring trends'
        },
        {
          company: 'DataFlow Systems',
          riskScore: 58,
          riskLevel: 'medium',
          sector: 'Technology',
          match: 87,
          explanation: 'Medium risk tech company with stock volatility concerns'
        },
        {
          company: 'CloudNet Solutions',
          riskScore: 45,
          riskLevel: 'medium',
          sector: 'Technology',
          match: 82,
          explanation: 'Medium risk tech company with recent negative sentiment'
        }
      ];
      setQueryResults(mockResults);
      setIsProcessing(false);
    }, 2000);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-danger-600 bg-danger-50';
      case 'medium': return 'text-warning-600 bg-warning-50';
      case 'low': return 'text-success-600 bg-success-50';
      default: return 'text-secondary-600 bg-secondary-50';
    }
  };

  const getActionColor = (action) => {
    switch (action) {
      case 'AVOID': return 'text-danger-600 bg-danger-50';
      case 'CONSIDER': return 'text-success-600 bg-success-50';
      case 'MONITOR': return 'text-warning-600 bg-warning-50';
      case 'EXPLORE': return 'text-primary-600 bg-primary-50';
      default: return 'text-secondary-600 bg-secondary-50';
    }
  };

  const generateReport = (type) => {
    const newReport = {
      id: Date.now(),
      title: `Custom ${type} Report - ${new Date().toLocaleString()}`,
      type: type,
      generated: new Date().toLocaleString(),
      format: 'PDF',
      size: '1.2 MB',
      pages: type === 'comprehensive' ? 20 : 8,
      insights: Math.floor(Math.random() * 100) + 50,
      companies: Math.floor(Math.random() * 30) + 10
    };
    setGeneratedReports([newReport, ...generatedReports]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary-600" />
          Intelligent Insights & AI Analytics
        </h3>
        <div className="text-sm text-secondary-600">
          AI-powered analysis and recommendations
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-secondary-100 rounded-lg p-1">
        <button
          onClick={() => setInsightType('query')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            insightType === 'query' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Search className="w-4 h-4 inline mr-2" />
          Natural Language Queries
        </button>
        <button
          onClick={() => setInsightType('anomaly')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            insightType === 'anomaly' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <AlertTriangle className="w-4 h-4 inline mr-2" />
          Anomaly Detection
        </button>
        <button
          onClick={() => setInsightType('recommendations')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            insightType === 'recommendations' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Target className="w-4 h-4 inline mr-2" />
          Recommendations
        </button>
        <button
          onClick={() => setInsightType('reports')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            insightType === 'reports' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <FileText className="w-4 h-4 inline mr-2" />
          Report Generation
        </button>
      </div>

      {/* Natural Language Queries */}
      {insightType === 'query' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Search className="w-4 h-4" />
              Ask AI About Companies
            </h4>
            <div className="flex gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleNaturalLanguageQuery()}
                  placeholder="Try: 'Show me tech companies with high risk' or 'Which companies are safe to invest in?'"
                  className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              <button
                onClick={handleNaturalLanguageQuery}
                disabled={isProcessing || !query.trim()}
                className="btn-primary flex items-center gap-2 px-6"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4" />
                    Ask AI
                  </>
                )}
              </button>
            </div>
            
            {/* Query Examples */}
            <div className="flex flex-wrap gap-2 mt-3">
              {[
                'Tech companies with high risk',
                'Safe investment options',
                'Companies with declining hiring',
                'Best performing sectors',
                'High risk companies in finance'
              ].map((example) => (
                <button
                  key={example}
                  onClick={() => setQuery(example)}
                  className="px-3 py-1 text-sm bg-secondary-100 hover:bg-secondary-200 rounded-full transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>

          {/* Query Results */}
          {queryResults.length > 0 && (
            <div className="content-card">
              <h4 className="font-semibold text-secondary-900 mb-4">AI Query Results</h4>
              <div className="space-y-4">
                {queryResults.map((result, index) => (
                  <div key={index} className="p-4 bg-secondary-50 rounded-lg border border-secondary-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h5 className="font-semibold text-secondary-900">{result.company}</h5>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            result.riskLevel === 'high' ? 'bg-danger-100 text-danger-700' :
                            result.riskLevel === 'medium' ? 'bg-warning-100 text-warning-700' :
                            'bg-success-100 text-success-700'
                          }`}>
                            {result.riskLevel.toUpperCase()}
                          </span>
                          <span className="text-xs text-secondary-600">{result.sector}</span>
                        </div>
                        <p className="text-sm text-secondary-600 mb-2">{result.explanation}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1">
                            <span className="font-medium">Risk Score:</span>
                            <span className={`font-bold ${
                              result.riskScore >= 60 ? 'text-danger-600' :
                              result.riskScore >= 40 ? 'text-warning-600' :
                              'text-success-600'
                            }`}>
                              {result.riskScore}
                            </span>
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="font-medium">Match:</span>
                            <span className="font-bold text-primary-600">{result.match}%</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Anomaly Detection */}
      {insightType === 'anomaly' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="kpi-card">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-danger-600" />
                <div className="kpi-label">High Risk Anomalies</div>
              </div>
              <div className="kpi-value text-2xl">{anomalies.filter(a => a.severity === 'high').length}</div>
            </div>
            <div className="kpi-card">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-warning-600" />
                <div className="kpi-label">Total Anomalies</div>
              </div>
              <div className="kpi-value text-2xl">{anomalies.length}</div>
            </div>
            <div className="kpi-card">
              <div className="flex items-center gap-2 mb-2">
                <Brain className="w-4 h-4 text-primary-600" />
                <div className="kpi-label">Avg Confidence</div>
              </div>
              <div className="kpi-value text-2xl">
                {anomalies.length > 0 
                  ? (anomalies.reduce((sum, a) => sum + a.confidence, 0) / anomalies.length).toFixed(0)
                  : 0}%
              </div>
            </div>
            <div className="kpi-card">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-accent-600" />
                <div className="kpi-label">Last 24h</div>
              </div>
              <div className="kpi-value text-2xl">{anomalies.filter(a => 
                new Date(a.detected) > new Date(Date.now() - 24 * 60 * 60 * 1000)
              ).length}</div>
            </div>
          </div>

          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Detected Anomalies
            </h4>
            <div className="space-y-4">
              {anomalies.map((anomaly) => (
                <div key={anomaly.id} className="p-4 bg-secondary-50 rounded-lg border-l-4 border-danger-500">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h5 className="font-semibold text-secondary-900">{anomaly.company}</h5>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(anomaly.severity)}`}>
                          {anomaly.severity.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-secondary-600 mb-2">{anomaly.description}</p>
                      <div className="flex items-center gap-4 text-xs text-secondary-500">
                        <span>Detected: {anomaly.detected}</span>
                        <span>Confidence: {anomaly.confidence}%</span>
                        <span className="font-medium">{anomaly.impact}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Recommendations Engine */}
      {insightType === 'recommendations' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <Target className="w-4 h-4" />
              AI-Powered Recommendations
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommendations.map((rec) => (
                <div key={rec.id} className="p-4 bg-secondary-50 rounded-lg border border-secondary-200">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${getActionColor(rec.action)}`}>
                      {rec.action === 'AVOID' && <Shield className="w-5 h-5" />}
                      {rec.action === 'CONSIDER' && <TrendingUp className="w-5 h-5" />}
                      {rec.action === 'MONITOR' && <AlertTriangle className="w-5 h-5" />}
                      {rec.action === 'EXPLORE' && <Lightbulb className="w-5 h-5" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h5 className="font-semibold text-secondary-900">{rec.target}</h5>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getActionColor(rec.action)}`}>
                          {rec.action}
                        </span>
                      </div>
                      <p className="text-sm text-secondary-600 mb-3">{rec.reason}</p>
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-3">
                          <span>Confidence: {rec.confidence}%</span>
                          <span>Timeframe: {rec.timeframe}</span>
                        </div>
                        <span className="font-medium">{rec.potentialImpact}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Automated Report Generation */}
      {insightType === 'reports' && (
        <div className="space-y-6">
          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Generate AI Reports
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <button
                onClick={() => generateReport('comprehensive')}
                className="p-4 bg-primary-50 hover:bg-primary-100 rounded-lg border border-primary-200 transition-colors"
              >
                <FileText className="w-8 h-8 text-primary-600 mb-2" />
                <h5 className="font-semibold text-primary-900">Comprehensive Report</h5>
                <p className="text-sm text-primary-700">Full analysis with all insights</p>
              </button>
              <button
                onClick={() => generateReport('executive')}
                className="p-4 bg-accent-50 hover:bg-accent-100 rounded-lg border border-accent-200 transition-colors"
              >
                <Brain className="w-8 h-8 text-accent-600 mb-2" />
                <h5 className="font-semibold text-accent-900">Executive Summary</h5>
                <p className="text-sm text-accent-700">Key insights for leadership</p>
              </button>
              <button
                onClick={() => generateReport('dashboard')}
                className="p-4 bg-success-50 hover:bg-success-100 rounded-lg border border-success-200 transition-colors"
              >
                <BarChart3 className="w-8 h-8 text-success-600 mb-2" />
                <h5 className="font-semibold text-success-900">Dashboard Report</h5>
                <p className="text-sm text-success-700">Visual metrics and KPIs</p>
              </button>
            </div>
          </div>

          <div className="content-card">
            <h4 className="font-semibold text-secondary-900 mb-4">Generated Reports</h4>
            <div className="space-y-3">
              {generatedReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${
                      report.type === 'comprehensive' ? 'bg-primary-100 text-primary-600' :
                      report.type === 'executive' ? 'bg-accent-100 text-accent-600' :
                      'bg-success-100 text-success-600'
                    }`}>
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-secondary-900">{report.title}</h5>
                      <div className="flex items-center gap-3 text-sm text-secondary-600">
                        <span>{report.format}</span>
                        <span>•</span>
                        <span>{report.size}</span>
                        <span>•</span>
                        <span>{report.pages} pages</span>
                        <span>•</span>
                        <span>{report.insights} insights</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-secondary-500">{report.generated}</span>
                    <button className="p-2 hover:bg-secondary-200 rounded-lg transition-colors">
                      <Download className="w-4 h-4 text-secondary-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IntelligentInsights;
