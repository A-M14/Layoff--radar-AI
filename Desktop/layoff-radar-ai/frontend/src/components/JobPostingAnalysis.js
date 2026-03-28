import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Briefcase, TrendingUp, TrendingDown, Building, MapPin, DollarSign, Clock, Users, Search, AlertTriangle } from 'lucide-react';

const JobPostingAnalysis = ({ companyData }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('30days');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');

  // Mock job posting data
  const generateJobData = (days) => {
    const data = [];
    const now = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const basePostings = 50 + Math.sin(i * 0.3) * 20 + Math.random() * 15;
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        totalPostings: Math.floor(basePostings),
        activePostings: Math.floor(basePostings * 1.8),
        closedPostings: Math.floor(basePostings * 0.7),
        newPostings: Math.floor(basePostings * 0.3),
        engineering: Math.floor(basePostings * 0.4),
        sales: Math.floor(basePostings * 0.2),
        marketing: Math.floor(basePostings * 0.15),
        operations: Math.floor(basePostings * 0.15),
        hr: Math.floor(basePostings * 0.1),
        avgSalary: 95000 + Math.sin(i * 0.2) * 15000 + Math.random() * 10000,
        timeToFill: 25 + Math.cos(i * 0.4) * 10 + Math.random() * 5,
        remotePercentage: 65 + Math.sin(i * 0.3) * 20 + Math.random() * 10
      });
    }
    
    return data;
  };

  const timeframes = {
    '7days': 7,
    '30days': 30,
    '90days': 90,
    '6months': 180
  };

  const jobData = generateJobData(timeframes[selectedTimeframe]);

  const departments = [
    { key: 'engineering', name: 'Engineering', postings: 145, growth: -12, color: '#0ea5e9' },
    { key: 'sales', name: 'Sales', postings: 68, growth: -8, color: '#22c55e' },
    { key: 'marketing', name: 'Marketing', postings: 42, growth: -15, color: '#d946ef' },
    { key: 'operations', name: 'Operations', postings: 38, growth: -5, color: '#f59e0b' },
    { key: 'hr', name: 'Human Resources', postings: 25, growth: 2, color: '#64748b' }
  ];

  const locations = [
    { city: 'San Francisco', postings: 89, avgSalary: 125000, remote: 45 },
    { city: 'New York', postings: 76, avgSalary: 115000, remote: 52 },
    { city: 'Austin', postings: 54, avgSalary: 95000, remote: 38 },
    { city: 'Seattle', postings: 48, avgSalary: 118000, remote: 41 },
    { city: 'Remote', postings: 156, avgSalary: 105000, remote: 100 }
  ];

  const salaryRanges = [
    { range: '$0-50k', count: 12, color: '#64748b' },
    { range: '$50-75k', count: 28, color: '#64748b' },
    { range: '$75-100k', count: 85, color: '#0ea5e9' },
    { range: '$100-150k', count: 124, color: '#22c55e' },
    { range: '$150k+', count: 67, color: '#d946ef' }
  ];

  const skillsInDemand = [
    { skill: 'React', postings: 45, trend: 'up' },
    { skill: 'Python', postings: 38, trend: 'up' },
    { skill: 'AWS', postings: 32, trend: 'stable' },
    { skill: 'Data Science', postings: 28, trend: 'up' },
    { skill: 'DevOps', postings: 24, trend: 'down' }
  ];

  const latestData = jobData[jobData.length - 1];
  const previousData = jobData[jobData.length - 8]; // Compare with week ago

  const calculateGrowth = (current, previous) => {
    if (!previous) return 0;
    return ((current - previous) / previous) * 100;
  };

  const postingGrowth = calculateGrowth(latestData.totalPostings, previousData?.totalPostings);

  const getGrowthColor = (growth) => {
    if (growth > 5) return 'text-success-600';
    if (growth < -5) return 'text-danger-600';
    return 'text-warning-600';
  };

  const getGrowthIcon = (growth) => {
    if (growth > 5) return <TrendingUp className="w-4 h-4" />;
    if (growth < -5) return <TrendingDown className="w-4 h-4" />;
    return <div className="w-4 h-4 bg-warning-500 rounded-full"></div>;
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-3 h-3 text-success-600" />;
      case 'down': return <TrendingDown className="w-3 h-3 text-danger-600" />;
      default: return <div className="w-3 h-3 bg-warning-600 rounded-full"></div>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-primary-600" />
          Job Posting Analysis
        </h3>
        <div className="flex gap-3">
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="6months">Last 6 Months</option>
          </select>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Briefcase className="w-4 h-4 text-primary-600" />
            <div className="kpi-label">Active Postings</div>
          </div>
          <div className="kpi-value text-2xl">{latestData.activePostings}</div>
          <div className="flex items-center gap-1 text-sm">
            {getGrowthIcon(postingGrowth)}
            <span className={getGrowthColor(postingGrowth)}>
              {postingGrowth > 0 ? '+' : ''}{postingGrowth.toFixed(1)}%
            </span>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Search className="w-4 h-4 text-success-600" />
            <div className="kpi-label">New Postings</div>
          </div>
          <div className="kpi-value text-2xl">{latestData.newPostings}</div>
          <div className="text-sm text-secondary-600">Last {timeframes[selectedTimeframe]} days</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-accent-600" />
            <div className="kpi-label">Avg Salary</div>
          </div>
          <div className="kpi-value text-2xl">
            ${(latestData.avgSalary / 1000).toFixed(0)}K
          </div>
          <div className="text-sm text-secondary-600">Across all roles</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-warning-600" />
            <div className="kpi-label">Avg Time to Fill</div>
          </div>
          <div className="kpi-value text-2xl">{latestData.timeToFill.toFixed(0)}d</div>
          <div className="text-sm text-secondary-600">Days to hire</div>
        </div>
      </div>

      {/* Posting Trend Chart */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Job Posting Trends</h4>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={jobData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="date" 
              tick={{ fill: '#6b7280', fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Area
              type="monotone"
              dataKey="newPostings"
              stackId="1"
              stroke="#22c55e"
              fill="#22c55e"
              fillOpacity={0.6}
              name="New Postings"
            />
            <Area
              type="monotone"
              dataKey="closedPostings"
              stackId="1"
              stroke="#ef4444"
              fill="#ef4444"
              fillOpacity={0.6}
              name="Closed Postings"
            />
            <Legend />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Department Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Department Breakdown</h4>
          <div className="space-y-3">
            {departments.map((dept) => (
              <div key={dept.key} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }}></div>
                  <div>
                    <div className="font-medium text-sm">{dept.name}</div>
                    <div className="text-xs text-secondary-600">{dept.postings} active postings</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`font-medium text-sm ${getGrowthColor(dept.growth)}`}>
                    {dept.growth > 0 ? '+' : ''}{dept.growth}%
                  </span>
                  {getGrowthIcon(dept.growth)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Salary Distribution</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={salaryRanges}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="range" 
                tick={{ fill: '#6b7280', fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="count" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Geographic Distribution */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Geographic Distribution</h4>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {locations.map((location) => (
            <div key={location.city} className="text-center p-4 bg-secondary-50 rounded-lg">
              <div className="flex items-center justify-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-primary-600" />
                <div className="font-medium text-sm">{location.city}</div>
              </div>
              <div className="text-2xl font-bold text-primary-700">{location.postings}</div>
              <div className="text-xs text-secondary-600">postings</div>
              <div className="text-xs text-secondary-600 mt-1">
                ${(location.avgSalary / 1000).toFixed(0)}K avg
              </div>
              <div className="text-xs text-secondary-600">
                {location.remote}% remote
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills in Demand */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Skills in Demand</h4>
        <div className="space-y-3">
          {skillsInDemand.map((skill, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-primary-700">{skill.skill.charAt(0)}</span>
                </div>
                <div>
                  <div className="font-medium text-sm">{skill.skill}</div>
                  <div className="text-xs text-secondary-600">{skill.postings} postings</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {getTrendIcon(skill.trend)}
                <span className="text-xs text-secondary-600 capitalize">{skill.trend}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hiring Velocity */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Hiring Velocity Analysis</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-success-50 rounded-lg">
            <div className="text-2xl font-bold text-success-600">{latestData.timeToFill.toFixed(0)}d</div>
            <div className="text-sm text-success-700">Average Time to Fill</div>
            <div className="text-xs text-success-600 mt-1">
              {previousData && latestData.timeToFill < previousData.timeToFill ? '↓ Improving' : '↑ Slowing'}
            </div>
          </div>
          <div className="text-center p-4 bg-primary-50 rounded-lg">
            <div className="text-2xl font-bold text-primary-600">{latestData.remotePercentage.toFixed(0)}%</div>
            <div className="text-sm text-primary-700">Remote Positions</div>
            <div className="text-xs text-primary-600 mt-1">Of all active postings</div>
          </div>
          <div className="text-center p-4 bg-accent-50 rounded-lg">
            <div className="text-2xl font-bold text-accent-600">
              {((latestData.closedPostings / latestData.activePostings) * 100).toFixed(1)}%
            </div>
            <div className="text-sm text-accent-700">Fill Rate</div>
            <div className="text-xs text-accent-600 mt-1">Closed vs Active</div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Key Hiring Insights</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 p-3 bg-warning-50 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-warning-600 mt-1" />
            <div>
              <div className="font-medium text-sm text-warning-900">Engineering Hiring Slowdown</div>
              <div className="text-xs text-warning-700">
                Engineering postings down 12% - potential restructuring signal
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-success-50 rounded-lg">
            <TrendingUp className="w-5 h-5 text-success-600 mt-1" />
            <div>
              <div className="font-medium text-sm text-success-900">HR Expansion</div>
              <div className="text-xs text-success-700">
                HR postings up 2% - could indicate restructuring preparation
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-primary-50 rounded-lg">
            <Users className="w-5 h-5 text-primary-600 mt-1" />
            <div>
              <div className="font-medium text-sm text-primary-900">Remote Work Dominance</div>
              <div className="text-xs text-primary-700">
                {latestData.remotePercentage.toFixed(0)}% of positions offer remote work
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-accent-50 rounded-lg">
            <DollarSign className="w-5 h-5 text-accent-600 mt-1" />
            <div>
              <div className="font-medium text-sm text-accent-900">Competitive Salaries</div>
              <div className="text-xs text-accent-700">
                Average salary ${(latestData.avgSalary / 1000).toFixed(0)}K - above market rate
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobPostingAnalysis;
