import React from 'react';
import { BarChart3, PieChart, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RePieChart, Pie, Cell } from 'recharts';

const AnalyticsDashboard = () => {
  // Mock data
  const stats = {
    analyses_completed: 24,
    comparisons_completed: 8,
    simulations_completed: 12,
    session_duration: '2h 15m'
  };

  const riskScores = [15, 22, 35, 42, 48, 55, 62, 68, 75, 82];
  const riskLevels = [
    { name: 'Low', value: 8, color: '#22c55e' },
    { name: 'Medium', value: 12, color: '#f59e0b' },
    { name: 'High', value: 3, color: '#ef4444' },
    { name: 'Critical', value: 1, color: '#dc2626' }
  ];

  const recentAnalyses = [
    { company: 'Apple Inc.', riskScore: 45, riskLevel: 'MEDIUM', timeline: '2-4 months' },
    { company: 'Microsoft Corp.', riskScore: 28, riskLevel: 'LOW', timeline: 'Low probability' },
    { company: 'Google Inc.', riskScore: 67, riskLevel: 'HIGH', timeline: '1-2 months' },
    { company: 'Amazon Inc.', riskScore: 52, riskLevel: 'MEDIUM', timeline: '2-4 months' },
    { company: 'Tesla Inc.', riskScore: 78, riskLevel: 'CRITICAL', timeline: '1-2 months' }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
          <BarChart3 className="w-6 h-6" />
          Analytics Dashboard
        </h1>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="kpi-card">
          <div className="kpi-label">Total Analyses</div>
          <div className="kpi-value">{stats.analyses_completed}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Comparisons</div>
          <div className="kpi-value">{stats.comparisons_completed}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Simulations</div>
          <div className="kpi-value">{stats.simulations_completed}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Session Duration</div>
          <div className="kpi-value text-lg">{stats.session_duration}</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Risk Score Distribution */}
        <div className="content-card">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Risk Score Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={riskScores.map((score, index) => ({ score, count: Math.floor(Math.random() * 5) + 1 }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="score" 
                tick={{ fill: '#6b7280', fontSize: 12 }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis 
                tick={{ fill: '#6b7280', fontSize: 12 }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Level Breakdown */}
        <div className="content-card">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <PieChart className="w-4 h-4" />
            Risk Level Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <RePieChart>
              <Pie
                data={riskLevels}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {riskLevels.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </RePieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Analyses Table */}
      <div className="content-card">
        <h3 className="font-semibold text-gray-900 mb-4">📋 Recent Analyses</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Risk Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Risk Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Timeline
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentAnalyses.map((analysis, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {analysis.company}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {analysis.riskScore}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      analysis.riskLevel === 'LOW' ? 'bg-green-100 text-green-800' :
                      analysis.riskLevel === 'MEDIUM' ? 'bg-yellow-100 text-yellow-800' :
                      analysis.riskLevel === 'HIGH' ? 'bg-red-100 text-red-800' :
                      'bg-red-200 text-red-900'
                    }`}>
                      {analysis.riskLevel}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {analysis.timeline}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
