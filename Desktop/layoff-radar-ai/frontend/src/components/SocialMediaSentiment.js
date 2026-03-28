import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Twitter, MessageCircle, TrendingUp, TrendingDown, Users, Hash, Heart, Share2, ThumbsUp, AlertTriangle } from 'lucide-react';

const SocialMediaSentiment = ({ companyData }) => {
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [timeRange, setTimeRange] = useState('7days');
  const [sentimentFilter, setSentimentFilter] = useState('all');

  // Mock social media data
  const generateSentimentData = (days) => {
    const data = [];
    const now = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const baseSentiment = 0.2 + Math.sin(i * 0.5) * 0.3 + Math.random() * 0.2;
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        fullDate: date.toISOString(),
        overall: baseSentiment,
        twitter: baseSentiment + Math.random() * 0.2 - 0.1,
        reddit: baseSentiment + Math.random() * 0.3 - 0.15,
        linkedin: baseSentiment + Math.random() * 0.15 - 0.075,
        mentions: Math.floor(Math.random() * 5000) + 1000,
        engagement: Math.floor(Math.random() * 50000) + 10000,
        reach: Math.floor(Math.random() * 100000) + 50000,
        positive: Math.floor(Math.random() * 60) + 20,
        neutral: Math.floor(Math.random() * 30) + 10,
        negative: Math.floor(Math.random() * 20) + 5
      });
    }
    
    return data;
  };

  const timeRanges = {
    '24hours': 1,
    '7days': 7,
    '30days': 30,
    '90days': 90
  };

  const sentimentData = generateSentimentData(timeRanges[timeRange]);

  const platforms = [
    { 
      key: 'twitter', 
      name: 'Twitter/X', 
      icon: <Twitter className="w-4 h-4" />,
      color: '#1DA1F2',
      mentions: 15420,
      sentiment: 0.35,
      engagement: 89500
    },
    { 
      key: 'reddit', 
      name: 'Reddit', 
      icon: <MessageCircle className="w-4 h-4" />,
      color: '#FF4500',
      mentions: 8930,
      sentiment: 0.18,
      engagement: 45200
    },
    { 
      key: 'linkedin', 
      name: 'LinkedIn', 
      icon: <Users className="w-4 h-4" />,
      color: '#0077B5',
      mentions: 6780,
      sentiment: 0.42,
      engagement: 23400
    }
  ];

  const trendingTopics = [
    { topic: '#layoffs', mentions: 3420, sentiment: -0.25, trend: 'up' },
    { topic: '#hiring', mentions: 2180, sentiment: 0.45, trend: 'up' },
    { topic: '#restructuring', mentions: 1560, sentiment: -0.15, trend: 'down' },
    { topic: '#earnings', mentions: 980, sentiment: 0.32, trend: 'stable' },
    { topic: '#workfromhome', mentions: 750, sentiment: 0.28, trend: 'up' }
  ];

  const influencerSentiment = [
    { name: 'Tech Analyst', followers: '2.3M', sentiment: 0.42, verified: true },
    { name: 'Business News', followers: '1.8M', sentiment: 0.18, verified: true },
    { name: 'Industry Expert', followers: '850K', sentiment: -0.12, verified: false },
    { name: 'Financial Advisor', followers: '1.2M', sentiment: 0.35, verified: true },
    { name: 'Market Watcher', followers: '650K', sentiment: -0.08, verified: false }
  ];

  const getSentimentColor = (sentiment) => {
    if (sentiment > 0.2) return '#22c55e';
    if (sentiment < -0.2) return '#ef4444';
    return '#f59e0b';
  };

  const getSentimentLabel = (sentiment) => {
    if (sentiment > 0.2) return 'Positive';
    if (sentiment < -0.2) return 'Negative';
    return 'Neutral';
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-3 h-3 text-success-600" />;
      case 'down': return <TrendingDown className="w-3 h-3 text-danger-600" />;
      default: return <div className="w-3 h-3 bg-warning-600 rounded-full"></div>;
    }
  };

  const filteredData = sentimentData.map(item => {
    const filtered = { 
      date: item.date,
      mentions: item.mentions,
      engagement: item.engagement,
      reach: item.reach
    };
    
    if (selectedPlatform === 'all') {
      filtered.sentiment = item.overall;
    } else {
      filtered.sentiment = item[selectedPlatform] || item.overall;
    }
    
    return filtered;
  });

  const latestData = sentimentData[sentimentData.length - 1];
  const sentimentDistribution = [
    { name: 'Positive', value: latestData.positive, color: '#22c55e' },
    { name: 'Neutral', value: latestData.neutral, color: '#f59e0b' },
    { name: 'Negative', value: latestData.negative, color: '#ef4444' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-primary-600" />
          Social Media Sentiment Analysis
        </h3>
        <div className="flex gap-3">
          <select
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value)}
            className="px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">All Platforms</option>
            {platforms.map(platform => (
              <option key={platform.key} value={platform.key}>{platform.name}</option>
            ))}
          </select>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="24hours">Last 24 Hours</option>
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
          </select>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <MessageCircle className="w-4 h-4 text-primary-600" />
            <div className="kpi-label">Total Mentions</div>
          </div>
          <div className="kpi-value text-2xl">
            {platforms.reduce((sum, p) => sum + p.mentions, 0).toLocaleString()}
          </div>
          <div className="text-sm text-secondary-600">Last {timeRange.replace('days', ' days')}</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-4 h-4 text-accent-600" />
            <div className="kpi-label">Overall Sentiment</div>
          </div>
          <div className="kpi-value text-2xl" style={{ color: getSentimentColor(latestData.overall) }}>
            {(latestData.overall * 100).toFixed(1)}%
          </div>
          <div className="text-sm text-secondary-600">{getSentimentLabel(latestData.overall)}</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Share2 className="w-4 h-4 text-success-600" />
            <div className="kpi-label">Engagement</div>
          </div>
          <div className="kpi-value text-2xl">
            {platforms.reduce((sum, p) => sum + p.engagement, 0).toLocaleString()}
          </div>
          <div className="text-sm text-secondary-600">Likes, shares, comments</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-warning-600" />
            <div className="kpi-label">Reach</div>
          </div>
          <div className="kpi-value text-2xl">
            {(latestData.reach / 1000).toFixed(0)}K
          </div>
          <div className="text-sm text-secondary-600">Unique users</div>
        </div>
      </div>

      {/* Platform Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Platform Performance</h4>
          <div className="space-y-3">
            {platforms.map((platform) => (
              <div key={platform.key} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: `${platform.color}20` }}>
                    <div style={{ color: platform.color }}>
                      {platform.icon}
                    </div>
                  </div>
                  <div>
                    <div className="font-medium text-sm">{platform.name}</div>
                    <div className="text-xs text-secondary-600">
                      {platform.mentions.toLocaleString()} mentions
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium" style={{ color: getSentimentColor(platform.sentiment) }}>
                    {(platform.sentiment * 100).toFixed(1)}%
                  </div>
                  <div className="text-xs text-secondary-600">sentiment</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Sentiment Distribution</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={sentimentDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {sentimentDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sentiment Trend Chart */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Sentiment Trend Analysis</h4>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={filteredData}>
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
              domain={[-1, 1]}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
              formatter={(value) => [
                typeof value === 'number' ? (value * 100).toFixed(1) + '%' : value,
                'Sentiment Score'
              ]}
            />
            <Line
              type="monotone"
              dataKey="sentiment"
              stroke="#0ea5e9"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Trending Topics */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Trending Topics</h4>
        <div className="space-y-3">
          {trendingTopics.map((topic, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Hash className="w-4 h-4 text-primary-600" />
                <div>
                  <div className="font-medium text-sm">{topic.topic}</div>
                  <div className="text-xs text-secondary-600">
                    {topic.mentions.toLocaleString()} mentions
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="font-medium text-sm" style={{ color: getSentimentColor(topic.sentiment) }}>
                    {(topic.sentiment * 100).toFixed(1)}%
                  </div>
                  <div className="text-xs text-secondary-600">sentiment</div>
                </div>
                {getTrendIcon(topic.trend)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Influencer Sentiment */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Influencer Sentiment</h4>
        <div className="space-y-3">
          {influencerSentiment.map((influencer, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-semibold">
                  {influencer.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <div className="font-medium text-sm">{influencer.name}</div>
                    {influencer.verified && (
                      <div className="w-4 h-4 bg-primary-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                  <div className="text-xs text-secondary-600">{influencer.followers} followers</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-sm" style={{ color: getSentimentColor(influencer.sentiment) }}>
                  {(influencer.sentiment * 100).toFixed(1)}%
                </div>
                <div className="text-xs text-secondary-600">sentiment</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Insights */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Key Insights</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 p-3 bg-success-50 rounded-lg">
            <ThumbsUp className="w-5 h-5 text-success-600 mt-1" />
            <div>
              <div className="font-medium text-sm text-success-900">Positive Momentum</div>
              <div className="text-xs text-success-700">
                Sentiment has improved by 15% over the last {timeRange.replace('days', ' days')}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-warning-50 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-warning-600 mt-1" />
            <div>
              <div className="font-medium text-sm text-warning-900">Elevated Layoff Discussion</div>
              <div className="text-xs text-warning-700">
                #layoffs trending with negative sentiment
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-primary-50 rounded-lg">
            <Twitter className="w-5 h-5 text-primary-600 mt-1" />
            <div>
              <div className="font-medium text-sm text-primary-900">Twitter Leading Sentiment</div>
              <div className="text-xs text-primary-700">
                Twitter shows highest engagement and most positive sentiment
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-accent-50 rounded-lg">
            <Users className="w-5 h-5 text-accent-600 mt-1" />
            <div>
              <div className="font-medium text-sm text-accent-900">Influencer Impact</div>
              <div className="text-xs text-accent-700">
                Verified accounts driving 60% of conversation
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialMediaSentiment;
