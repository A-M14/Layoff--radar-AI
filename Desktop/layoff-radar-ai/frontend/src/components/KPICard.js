import React from 'react';

const KPICard = ({ label, value, suffix, riskLevel, small = false, icon, trend }) => {
  const getRiskColor = (level) => {
    switch (level) {
      case 'low':
        return 'text-success-600';
      case 'medium':
        return 'text-warning-600';
      case 'high':
        return 'text-danger-600';
      case 'critical':
        return 'text-critical-600';
      default:
        return 'text-primary-600';
    }
  };

  const getRiskBg = (level) => {
    switch (level) {
      case 'low':
        return 'bg-success-50 border-success-200';
      case 'medium':
        return 'bg-warning-50 border-warning-200';
      case 'high':
        return 'bg-danger-50 border-danger-200';
      case 'critical':
        return 'bg-critical-50 border-critical-200';
      default:
        return 'bg-primary-50 border-primary-200';
    }
  };

  const getTrendIcon = (trend) => {
    if (!trend) return null;
    const isPositive = trend > 0;
    return (
      <span className={`inline-flex items-center gap-1 text-xs font-medium ${
        isPositive ? 'text-success-600' : 'text-danger-600'
      }`}>
        {isPositive ? '↑' : '↓'} {Math.abs(trend)}%
      </span>
    );
  };

  return (
    <div className={`kpi-card ${getRiskBg(riskLevel)} border-2 relative group`}>
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="kpi-label">{label}</div>
          {icon && (
            <div className={`p-2 rounded-lg ${getRiskBg(riskLevel)}`}>
              {icon}
            </div>
          )}
        </div>
        
        {/* Value */}
        <div className={`kpi-value ${small ? 'text-2xl' : 'text-4xl'} ${getRiskColor(riskLevel)} mb-2`}>
          {value}
          {suffix && (
            <span className="text-lg font-normal text-secondary-600 ml-1">{suffix}</span>
          )}
        </div>
        
        {/* Trend indicator */}
        {trend && (
          <div className="flex items-center justify-between">
            {getTrendIcon(trend)}
          </div>
        )}
        
        {/* Decorative element */}
        <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
      </div>
    </div>
  );
};

export default KPICard;
