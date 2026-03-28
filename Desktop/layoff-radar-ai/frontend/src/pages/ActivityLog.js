import React, { useState } from 'react';
import { FileText, Filter, Trash2 } from 'lucide-react';

const ActivityLog = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  
  // Mock data
  const stats = {
    total_entries: 156,
    errors_encountered: 3,
    session_start: '2024-03-26 09:00:00'
  };

  const activities = [
    { timestamp: '2024-03-26 14:32:15', entry_id: 'ACT-001', action: 'Analysis', message: 'Completed risk analysis for Apple Inc.' },
    { timestamp: '2024-03-26 14:28:42', entry_id: 'ACT-002', action: 'Comparison', message: 'Compared Apple Inc. vs Microsoft Corp.' },
    { timestamp: '2024-03-26 14:15:33', entry_id: 'ACT-003', action: 'Simulation', message: 'Ran what-if simulation for AAPL' },
    { timestamp: '2024-03-26 13:45:12', entry_id: 'ACT-004', action: 'Analysis', message: 'Completed risk analysis for Google Inc.' },
    { timestamp: '2024-03-26 13:22:08', entry_id: 'ACT-005', action: 'Error', message: 'Failed to fetch stock data for TSLA' },
    { timestamp: '2024-03-26 12:58:45', entry_id: 'ACT-006', action: 'Analysis', message: 'Completed risk analysis for Amazon Inc.' },
    { timestamp: '2024-03-26 12:33:21', entry_id: 'ACT-007', action: 'Comparison', message: 'Compared Amazon Inc. vs Tesla Inc.' },
    { timestamp: '2024-03-26 11:47:33', entry_id: 'ACT-008', action: 'Simulation', message: 'Ran what-if simulation for MSFT' }
  ];

  const uniqueActions = ['All', ...new Set(activities.map(a => a.action))];

  const filteredActivities = selectedFilter === 'All' 
    ? activities 
    : activities.filter(a => a.action === selectedFilter);

  const getActionColor = (action) => {
    switch (action) {
      case 'Analysis': return 'bg-blue-100 text-blue-800';
      case 'Comparison': return 'bg-green-100 text-green-800';
      case 'Simulation': return 'bg-purple-100 text-purple-800';
      case 'Error': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleClearTrail = () => {
    if (window.confirm('Are you sure you want to clear the activity log?')) {
      // In a real app, this would call an API
      alert('Activity log cleared successfully!');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
          <FileText className="w-6 h-6" />
          Activity Log
        </h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="kpi-card">
          <div className="kpi-label">Total Entries</div>
          <div className="kpi-value">{stats.total_entries}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Errors</div>
          <div className="kpi-value text-danger">{stats.errors_encountered}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Session Start</div>
          <div className="kpi-value text-sm">{stats.session_start}</div>
        </div>
      </div>

      {/* Filter Options */}
      <div className="content-card">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <Filter className="w-4 h-4 text-gray-500" />
            <label className="text-sm font-medium text-gray-700">Filter by Action:</label>
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              {uniqueActions.map(action => (
                <option key={action} value={action}>{action}</option>
              ))}
            </select>
          </div>
          
          <button
            onClick={handleClearTrail}
            className="btn-secondary flex items-center gap-2 text-red-600 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
            Clear Trail
          </button>
        </div>
      </div>

      {/* Activity Table */}
      <div className="content-card">
        <h3 className="font-semibold text-gray-900 mb-4">
          📜 Activity History {selectedFilter !== 'All' && `(${filteredActivities.length} entries)`}
        </h3>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Timestamp
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Entry ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Message
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredActivities.map((activity, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {activity.timestamp}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-500">
                    {activity.entry_id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getActionColor(activity.action)}`}>
                      {activity.action}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {activity.message}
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

export default ActivityLog;
