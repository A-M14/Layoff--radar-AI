import React, { useState } from 'react';
import { Scale } from 'lucide-react';

const CompanyComparison = () => {
  const [company1, setCompany1] = useState({ name: '', ticker: '' });
  const [company2, setCompany2] = useState({ name: '', ticker: '' });
  const [comparisonResult, setComparisonResult] = useState(null);
  const [isComparing, setIsComparing] = useState(false);

  const handleCompare = () => {
    if (!company1.name || !company1.ticker || !company2.name || !company2.ticker) {
      alert('Please fill in all company details');
      return;
    }

    setIsComparing(true);
    
    // Simulate API call
    setTimeout(() => {
      const mockResult = {
        analysis: {
          higher_risk_company: company1.name,
          risk_difference: 15.2,
          risk_gap_percentage: 23.5,
          recommendation: `${company1.name} shows higher risk due to negative market sentiment and hiring slowdown. Consider monitoring ${company2.name} for investment opportunities.`
        },
        company1: {
          name: company1.name,
          risk_score: 68,
          risk_level: 'medium',
          time_prediction: '2-4 months'
        },
        company2: {
          name: company2.name,
          risk_score: 52,
          risk_level: 'medium',
          time_prediction: 'Low probability'
        },
        breakdown_comparison: {
          news_sentiment: { company1: 75, company2: 45 },
          stock_performance: { company1: 60, company2: 55 },
          hiring_trends: { company1: 70, company2: 50 },
          business_events: { company1: 65, company2: 58 }
        }
      };
      
      setComparisonResult(mockResult);
      setIsComparing(false);
    }, 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
          <Scale className="w-6 h-6" />
          Company Comparison
        </h1>
      </div>

      {/* Input Section */}
      <div className="content-card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Company 1 */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">🏢 Company 1</h3>
            <input
              type="text"
              placeholder="Company Name"
              value={company1.name}
              onChange={(e) => setCompany1({ ...company1, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
            <input
              type="text"
              placeholder="Stock Ticker"
              value={company1.ticker}
              onChange={(e) => setCompany1({ ...company1, ticker: e.target.value.toUpperCase() })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Company 2 */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">🏢 Company 2</h3>
            <input
              type="text"
              placeholder="Company Name"
              value={company2.name}
              onChange={(e) => setCompany2({ ...company2, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
            <input
              type="text"
              placeholder="Stock Ticker"
              value={company2.ticker}
              onChange={(e) => setCompany2({ ...company2, ticker: e.target.value.toUpperCase() })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        <button
          onClick={handleCompare}
          disabled={isComparing}
          className="btn-primary mt-6"
        >
          {isComparing ? 'Comparing...' : '🔍 Compare Companies'}
        </button>
      </div>

      {/* Results */}
      {comparisonResult && (
        <div className="space-y-8 animate-fade-in">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="kpi-card">
              <div className="kpi-label">Higher Risk</div>
              <div className="kpi-value text-lg">{comparisonResult.analysis.higher_risk_company}</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Risk Difference</div>
              <div className="kpi-value text-lg">{comparisonResult.analysis.risk_difference}</div>
              <div className="text-sm text-gray-600">points</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Risk Gap</div>
              <div className="kpi-value text-lg">{comparisonResult.analysis.risk_gap_percentage}%</div>
            </div>
          </div>

          {/* Side-by-side comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`content-card risk-${comparisonResult.company1.risk_level}`}>
              <h4 className="font-semibold text-gray-900 mb-4">{comparisonResult.company1.name}</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Risk Score:</span>
                  <span className="font-medium">{comparisonResult.company1.risk_score}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Risk Level:</span>
                  <span className="font-medium uppercase">{comparisonResult.company1.risk_level}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Timeline:</span>
                  <span className="font-medium">{comparisonResult.company1.time_prediction}</span>
                </div>
              </div>
            </div>

            <div className={`content-card risk-${comparisonResult.company2.risk_level}`}>
              <h4 className="font-semibold text-gray-900 mb-4">{comparisonResult.company2.name}</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Risk Score:</span>
                  <span className="font-medium">{comparisonResult.company2.risk_score}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Risk Level:</span>
                  <span className="font-medium uppercase">{comparisonResult.company2.risk_level}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Timeline:</span>
                  <span className="font-medium">{comparisonResult.company2.time_prediction}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recommendation */}
          <div className="ai-summary">
            <h3 className="font-semibold text-gray-900 mb-3">💡 Investment Recommendation</h3>
            <p className="text-gray-700 leading-relaxed">
              {comparisonResult.analysis.recommendation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyComparison;
