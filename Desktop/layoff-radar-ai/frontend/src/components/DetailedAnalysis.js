import React from 'react';

const DetailedAnalysis = ({ rawData }) => {
  return (
    <div className="space-y-6">
      <h3 className="font-semibold text-gray-900">Detailed Analysis</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Market Sentiment */}
        <div className="space-y-2">
          <h4 className="font-medium text-gray-900">📰 Market Sentiment</h4>
          <div className="content-card p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Sentiment Score:</span>
              <span className="font-medium">{rawData.news.sentiment_score.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Articles Analyzed:</span>
              <span className="font-medium">{rawData.news.articles_analyzed}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Data Source:</span>
              <span className="font-medium">{rawData.news.source}</span>
            </div>
          </div>
        </div>

        {/* Stock Performance */}
        <div className="space-y-2">
          <h4 className="font-medium text-gray-900">📈 Stock Performance</h4>
          <div className="content-card p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">5-Day Change:</span>
              <span className="font-medium">{rawData.stock.change_percent}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Volatility:</span>
              <span className="font-medium">{rawData.stock.volatility}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Latest Price:</span>
              <span className="font-medium">${rawData.stock.latest_price}</span>
            </div>
          </div>
        </div>

        {/* Hiring Activity */}
        <div className="space-y-2">
          <h4 className="font-medium text-gray-900">💼 Hiring Activity</h4>
          <div className="content-card p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Change:</span>
              <span className="font-medium">{rawData.hiring.change_percent}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Trend:</span>
              <span className="font-medium">{rawData.hiring.trend}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Hiring Freeze:</span>
              <span className="font-medium">
                {rawData.hiring.hiring_freeze ? 'Yes' : 'No'}
              </span>
            </div>
          </div>
        </div>

        {/* Business Events */}
        <div className="space-y-2">
          <h4 className="font-medium text-gray-900">⚡ Business Events</h4>
          <div className="content-card p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Events:</span>
              <span className="font-medium">{rawData.events.detected_events.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Risk Level:</span>
              <span className="font-medium">{rawData.events.event_risk_level}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailedAnalysis;
