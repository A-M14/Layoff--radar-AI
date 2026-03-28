import React from 'react';
import { BarChart3 } from 'lucide-react';

const RiskFactorBreakdown = ({ breakdown }) => {
  const factors = [
    { name: 'News Sentiment', score: breakdown.news_sentiment.score, icon: '📰' },
    { name: 'Stock Performance', score: breakdown.stock_performance.score, icon: '📊' },
    { name: 'Hiring Trends', score: breakdown.hiring_trends.score, icon: '💼' },
    { name: 'Business Events', score: breakdown.business_events.score, icon: '⚡' }
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
        <BarChart3 className="w-5 h-5" />
        Risk Factor Breakdown
      </h2>
      
      <div className="space-y-4">
        {factors.map((factor, index) => (
          <div key={index} className="content-card">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                <span className="text-lg">{factor.icon}</span>
                <span className="font-medium text-gray-700">{factor.name}</span>
              </div>
              <span className="font-semibold text-primary-700">
                {factor.score}/100
              </span>
            </div>
            <div className="factor-bar">
              <div 
                className="factor-bar-fill"
                style={{ width: `${factor.score}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RiskFactorBreakdown;
