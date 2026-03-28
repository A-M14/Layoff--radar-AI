import React, { useState, useMemo } from 'react';
import { MapPin, TrendingUp, TrendingDown, Activity, AlertTriangle, Filter, Search } from 'lucide-react';

const HeatMaps = ({ companyData }) => {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [riskLevel, setRiskLevel] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock geographic data
  const geographicData = [
    {
      id: 1,
      city: 'San Francisco',
      state: 'CA',
      country: 'USA',
      lat: 37.7749,
      lng: -122.4194,
      riskScore: 68,
      companies: 145,
      avgSalary: 125000,
      growthRate: -5.2,
      trend: 'increasing',
      population: 884363,
      industry: 'Technology'
    },
    {
      id: 2,
      city: 'New York',
      state: 'NY',
      country: 'USA',
      lat: 40.7128,
      lng: -74.0060,
      riskScore: 45,
      companies: 89,
      avgSalary: 115000,
      growthRate: -2.1,
      trend: 'stable',
      population: 8336817,
      industry: 'Finance'
    },
    {
      id: 3,
      city: 'Austin',
      state: 'TX',
      country: 'USA',
      lat: 30.2672,
      lng: -97.7431,
      riskScore: 52,
      companies: 67,
      avgSalary: 95000,
      growthRate: 3.8,
      trend: 'decreasing',
      population: 965872,
      industry: 'Technology'
    },
    {
      id: 4,
      city: 'Seattle',
      state: 'WA',
      country: 'USA',
      lat: 47.6062,
      lng: -122.3321,
      riskScore: 58,
      companies: 78,
      avgSalary: 118000,
      growthRate: -4.5,
      trend: 'increasing',
      population: 737015,
      industry: 'Technology'
    },
    {
      id: 5,
      city: 'Boston',
      state: 'MA',
      country: 'USA',
      lat: 42.3601,
      lng: -71.0589,
      riskScore: 41,
      companies: 56,
      avgSalary: 108000,
      growthRate: 1.2,
      trend: 'stable',
      population: 675647,
      industry: 'Healthcare'
    },
    {
      id: 6,
      city: 'Chicago',
      state: 'IL',
      country: 'USA',
      lat: 41.8781,
      lng: -87.6298,
      riskScore: 38,
      companies: 92,
      avgSalary: 98000,
      growthRate: -1.8,
      trend: 'stable',
      population: 2693976,
      industry: 'Manufacturing'
    },
    {
      id: 7,
      city: 'Los Angeles',
      state: 'CA',
      country: 'USA',
      lat: 34.0522,
      lng: -118.2437,
      riskScore: 55,
      companies: 103,
      avgSalary: 105000,
      growthRate: -3.2,
      trend: 'increasing',
      population: 3979576,
      industry: 'Entertainment'
    },
    {
      id: 8,
      city: 'Denver',
      state: 'CO',
      country: 'USA',
      lat: 39.7392,
      lng: -104.9903,
      riskScore: 35,
      companies: 43,
      avgSalary: 92000,
      growthRate: 2.5,
      trend: 'decreasing',
      population: 715522,
      industry: 'Technology'
    }
  ];

  const getRiskColor = (score) => {
    if (score >= 70) return '#dc2626'; // Critical - Red
    if (score >= 50) return '#f59e0b'; // High - Orange
    if (score >= 30) return '#eab308'; // Medium - Yellow
    return '#22c55e'; // Low - Green
  };

  const getRiskLevel = (score) => {
    if (score >= 70) return 'Critical';
    if (score >= 50) return 'High';
    if (score >= 30) return 'Medium';
    return 'Low';
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="w-4 h-4 text-danger-600" />;
      case 'decreasing': return <TrendingDown className="w-4 h-4 text-success-600" />;
      default: return <Activity className="w-4 h-4 text-warning-600" />;
    }
  };

  const filteredData = useMemo(() => {
    return geographicData.filter(location => {
      const matchesRegion = selectedRegion === 'all' || location.state === selectedRegion;
      const matchesRisk = riskLevel === 'all' || 
        (riskLevel === 'critical' && location.riskScore >= 70) ||
        (riskLevel === 'high' && location.riskScore >= 50 && location.riskScore < 70) ||
        (riskLevel === 'medium' && location.riskScore >= 30 && location.riskScore < 50) ||
        (riskLevel === 'low' && location.riskScore < 30);
      const matchesSearch = searchTerm === '' || 
        location.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        location.state.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesRegion && matchesRisk && matchesSearch;
    });
  }, [selectedRegion, riskLevel, searchTerm]);

  const uniqueStates = [...new Set(geographicData.map(d => d.state))].sort();

  const stats = {
    totalLocations: filteredData.length,
    avgRiskScore: filteredData.length > 0 
      ? (filteredData.reduce((sum, d) => sum + d.riskScore, 0) / filteredData.length).toFixed(1)
      : 0,
    highRiskLocations: filteredData.filter(d => d.riskScore >= 50).length,
    totalCompanies: filteredData.reduce((sum, d) => sum + d.companies, 0)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary-600" />
          Geographic Risk Heat Map
        </h3>
        <div className="text-sm text-secondary-600">
          {stats.totalLocations} locations • {stats.totalCompanies} companies tracked
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-primary-600" />
            <div className="kpi-label">Total Locations</div>
          </div>
          <div className="kpi-value text-2xl">{stats.totalLocations}</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-warning-600" />
            <div className="kpi-label">Avg Risk Score</div>
          </div>
          <div className="kpi-value text-2xl">{stats.avgRiskScore}</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-danger-600" />
            <div className="kpi-label">High Risk Areas</div>
          </div>
          <div className="kpi-value text-2xl">{stats.highRiskLocations}</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-accent-600" />
            <div className="kpi-label">Total Companies</div>
          </div>
          <div className="kpi-value text-2xl">{stats.totalCompanies.toLocaleString()}</div>
        </div>
      </div>

      {/* Filters */}
      <div className="content-card">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-secondary-600" />
            <span className="text-sm font-medium text-secondary-700">Filters:</span>
          </div>
          
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-secondary-600" />
            <input
              type="text"
              placeholder="Search locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
            />
          </div>
          
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
          >
            <option value="all">All States</option>
            {uniqueStates.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
          
          <select
            value={riskLevel}
            onChange={(e) => setRiskLevel(e.target.value)}
            className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
          >
            <option value="all">All Risk Levels</option>
            <option value="critical">Critical (70+)</option>
            <option value="high">High (50-69)</option>
            <option value="medium">Medium (30-49)</option>
            <option value="low">Low (&lt;30)</option>
          </select>
        </div>
      </div>

      {/* Heat Map Visualization */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Geographic Risk Distribution</h4>
        
        {/* Simplified Heat Map Grid */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {geographicData.map((location) => (
            <div
              key={location.id}
              className="relative p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg"
              style={{
                backgroundColor: `${getRiskColor(location.riskScore)}20`,
                borderColor: getRiskColor(location.riskScore)
              }}
              title={`${location.city}, ${location.state} - Risk: ${location.riskScore}`}
            >
              <div className="text-center">
                <div className="font-semibold text-sm">{location.city}</div>
                <div className="text-xs text-secondary-600">{location.state}</div>
                <div className="mt-2">
                  <div className="text-lg font-bold" style={{ color: getRiskColor(location.riskScore) }}>
                    {location.riskScore}
                  </div>
                  <div className="text-xs text-secondary-600">Risk Score</div>
                </div>
              </div>
              
              {/* Trend indicator */}
              <div className="absolute top-2 right-2">
                {getTrendIcon(location.trend)}
              </div>
            </div>
          ))}
        </div>

        {/* Risk Legend */}
        <div className="flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-success-500 rounded"></div>
            <span>Low (&lt;30)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-warning-500 rounded"></div>
            <span>Medium (30-49)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span>High (50-69)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-600 rounded"></div>
            <span>Critical (70+)</span>
          </div>
        </div>
      </div>

      {/* Detailed Location List */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Location Details</h4>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-secondary-200">
            <thead className="bg-secondary-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Risk Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Companies
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Avg Salary
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Growth Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Trend
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                  Industry
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-secondary-200">
              {filteredData.map((location) => (
                <tr key={location.id} className="hover:bg-secondary-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-secondary-900">
                        {location.city}, {location.state}
                      </div>
                      <div className="text-xs text-secondary-500">
                        Pop: {location.population.toLocaleString()}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getRiskColor(location.riskScore) }}></div>
                      <span className="text-sm font-medium">{location.riskScore}</span>
                      <span className="text-xs text-secondary-500">({getRiskLevel(location.riskScore)})</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-600">
                    {location.companies}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-600">
                    ${(location.avgSalary / 1000).toFixed(0)}K
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-sm font-medium ${location.growthRate < 0 ? 'text-danger-600' : 'text-success-600'}`}>
                      {location.growthRate > 0 ? '+' : ''}{location.growthRate}%
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getTrendIcon(location.trend)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-600">
                    {location.industry}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Regional Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Regional Risk Analysis</h4>
          <div className="space-y-3">
            {uniqueStates.slice(0, 5).map(state => {
              const stateData = geographicData.filter(d => d.state === state);
              const avgRisk = stateData.reduce((sum, d) => sum + d.riskScore, 0) / stateData.length;
              
              return (
                <div key={state} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                  <div>
                    <div className="font-medium text-sm">{state}</div>
                    <div className="text-xs text-secondary-600">{stateData.length} locations</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium" style={{ color: getRiskColor(avgRisk) }}>
                      {avgRisk.toFixed(1)}
                    </div>
                    <div className="text-xs text-secondary-600">avg risk</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Industry Hotspots</h4>
          <div className="space-y-3">
            {['Technology', 'Finance', 'Healthcare', 'Manufacturing', 'Entertainment'].map(industry => {
              const industryData = geographicData.filter(d => d.industry === industry);
              const avgRisk = industryData.reduce((sum, d) => sum + d.riskScore, 0) / industryData.length;
              
              return (
                <div key={industry} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                  <div>
                    <div className="font-medium text-sm">{industry}</div>
                    <div className="text-xs text-secondary-600">{industryData.length} locations</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium" style={{ color: getRiskColor(avgRisk) }}>
                      {avgRisk.toFixed(1)}
                    </div>
                    <div className="text-xs text-secondary-600">avg risk</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeatMaps;
