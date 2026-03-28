import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, Building2, Users, DollarSign, AlertTriangle } from 'lucide-react';

const IndustryBenchmarking = ({ companyData }) => {
  const [selectedIndustry, setSelectedIndustry] = useState('Technology');
  const [benchmarkType, setBenchmarkType] = useState('risk');

  // Mock industry data
  const industryData = {
    Technology: {
      avgRiskScore: 42,
      avgLayoffRate: 3.2,
      avgGrowthRate: 8.5,
      avgMarketCap: 850,
      companies: ['Apple', 'Microsoft', 'Google', 'Amazon', 'Meta']
    },
    Finance: {
      avgRiskScore: 28,
      avgLayoffRate: 1.8,
      avgGrowthRate: 4.2,
      avgMarketCap: 1200,
      companies: ['JPMorgan', 'Bank of America', 'Wells Fargo', 'Goldman Sachs']
    },
    Healthcare: {
      avgRiskScore: 31,
      avgLayoffRate: 2.1,
      avgGrowthRate: 6.8,
      avgMarketCap: 650,
      companies: ['Johnson & Johnson', 'Pfizer', 'UnitedHealth', 'CVS Health']
    },
    Retail: {
      avgRiskScore: 58,
      avgLayoffRate: 5.8,
      avgGrowthRate: 2.3,
      avgMarketCap: 320,
      companies: ['Walmart', 'Amazon', 'Costco', 'Home Depot']
    }
  };

  const currentIndustry = industryData[selectedIndustry];

  const comparisonData = [
    {
      metric: 'Risk Score',
      company: companyData?.riskScore || 45,
      industry: currentIndustry.avgRiskScore,
      benchmark: 35
    },
    {
      metric: 'Layoff Rate %',
      company: companyData?.layoffRate || 3.5,
      industry: currentIndustry.avgLayoffRate,
      benchmark: 2.5
    },
    {
      metric: 'Growth Rate %',
      company: companyData?.growthRate || 7.2,
      industry: currentIndustry.avgGrowthRate,
      benchmark: 5.0
    },
    {
      metric: 'Market Cap (B)',
      company: companyData?.marketCap || 950,
      industry: currentIndustry.avgMarketCap,
      benchmark: 800
    }
  ];

  const radarData = [
    { subject: 'Risk Score', company: companyData?.riskScore || 45, industry: currentIndustry.avgRiskScore, fullMark: 100 },
    { subject: 'Stability', company: 75, industry: 68, fullMark: 100 },
    { subject: 'Growth', company: companyData?.growthRate || 7.2, industry: currentIndustry.avgGrowthRate, fullMark: 15 },
    { subject: 'Innovation', company: 82, industry: 75, fullMark: 100 },
    { subject: 'Market Position', company: 88, industry: 72, fullMark: 100 },
    { subject: 'Financial Health', company: 79, industry: 71, fullMark: 100 }
  ];

  const getPerformanceColor = (company, industry) => {
    const ratio = company / industry;
    if (ratio > 1.1) return 'text-success-600';
    if (ratio < 0.9) return 'text-danger-600';
    return 'text-warning-600';
  };

  const getPerformanceIcon = (company, industry) => {
    const ratio = company / industry;
    if (ratio > 1.1) return <TrendingUp className="w-4 h-4 text-success-600" />;
    if (ratio < 0.9) return <AlertTriangle className="w-4 h-4 text-danger-600" />;
    return <AlertTriangle className="w-4 h-4 text-warning-600" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text">Industry Benchmarking</h3>
        <div className="flex gap-3">
          <select
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            {Object.keys(industryData).map(industry => (
              <option key={industry} value={industry}>{industry}</option>
            ))}
          </select>
          <select
            value={benchmarkType}
            onChange={(e) => setBenchmarkType(e.target.value)}
            className="px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="risk">Risk Analysis</option>
            <option value="performance">Performance</option>
            <option value="growth">Growth Metrics</option>
          </select>
        </div>
      </div>

      {/* Industry Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Building2 className="w-4 h-4 text-primary-600" />
            <div className="kpi-label">Industry Avg Risk</div>
          </div>
          <div className="kpi-value text-2xl">{currentIndustry.avgRiskScore}</div>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-warning-600" />
            <div className="kpi-label">Layoff Rate</div>
          </div>
          <div className="kpi-value text-2xl">{currentIndustry.avgLayoffRate}%</div>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-success-600" />
            <div className="kpi-label">Growth Rate</div>
          </div>
          <div className="kpi-value text-2xl">{currentIndustry.avgGrowthRate}%</div>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-accent-600" />
            <div className="kpi-label">Avg Market Cap</div>
          </div>
          <div className="kpi-value text-2xl">${currentIndustry.avgMarketCap}B</div>
        </div>
      </div>

      {/* Comparison Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart Comparison */}
        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Performance vs Industry</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="metric" tick={{ fill: '#6b7280', fontSize: 12 }} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="company" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              <Bar dataKey="industry" fill="#d946ef" radius={[4, 4, 0, 0]} />
              <Bar dataKey="benchmark" fill="#22c55e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Radar Chart */}
        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Multi-Factor Analysis</h4>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#6b7280', fontSize: 10 }} />
              <Radar name="Company" dataKey="company" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.6} />
              <Radar name="Industry" dataKey="industry" stroke="#d946ef" fill="#d946ef" fillOpacity={0.6} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Comparison Table */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Detailed Metrics Comparison</h4>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-secondary-200">
            <thead className="bg-secondary-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Metric</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Company</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Industry Avg</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Benchmark</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">Performance</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-secondary-200">
              {comparisonData.map((item, index) => (
                <tr key={index} className="hover:bg-secondary-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-secondary-900">
                    {item.metric}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-600">
                    {item.company}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-600">
                    {item.industry}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-600">
                    {item.benchmark}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {getPerformanceIcon(item.company, item.industry)}
                      <span className={`text-sm font-medium ${getPerformanceColor(item.company, item.industry)}`}>
                        {((item.company / item.industry) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Industry Peers */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Industry Peers</h4>
        <div className="flex flex-wrap gap-2">
          {currentIndustry.companies.map((company, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
            >
              {company}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IndustryBenchmarking;
