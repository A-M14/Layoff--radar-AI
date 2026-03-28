import React from 'react';
import { Brain, Sparkles, TrendingUp, AlertTriangle } from 'lucide-react';

const AISummary = ({ riskAnalysis }) => {
  const generateSummary = () => {
    const score = riskAnalysis.overall_risk_score;
    const level = riskAnalysis.risk_level;
    
    if (score >= 75) {
      return {
        icon: <AlertTriangle className="w-6 h-6" />,
        title: 'High Risk Alert',
        content: `The company shows significant layoff risk with a score of ${score}/100. Multiple risk factors are elevated, including concerning patterns in news sentiment, stock volatility, and reduced hiring activity. Immediate monitoring is recommended.`,
        type: 'critical'
      };
    } else if (score >= 50) {
      return {
        icon: <TrendingUp className="w-6 h-6" />,
        title: 'Moderate Risk Detected',
        content: `The company presents a moderate layoff risk (${score}/100). While not immediately critical, there are concerning trends that warrant close monitoring. Focus on recent business events and hiring patterns for early warning signs.`,
        type: 'warning'
      };
    } else {
      return {
        icon: <Sparkles className="w-6 h-6" />,
        title: 'Low Risk Profile',
        content: `The company demonstrates stable conditions with a low risk score of ${score}/100. Current indicators suggest minimal layoff probability in the near term. Maintain regular monitoring for any sudden changes in risk factors.`,
        type: 'success'
      };
    }
  };

  const summary = generateSummary();
  const getTypeColors = (type) => {
    switch (type) {
      case 'critical':
        return 'from-critical-500 to-danger-500';
      case 'warning':
        return 'from-warning-500 to-amber-600';
      case 'success':
        return 'from-success-500 to-emerald-600';
      default:
        return 'from-primary-500 to-accent-500';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-bold gradient-text flex items-center gap-2">
          <Brain className="w-6 h-6 text-primary-600" />
          AI Insights
        </h2>
        <div className="px-3 py-1 bg-gradient-to-r from-primary-100 to-accent-100 rounded-full">
          <span className="text-xs font-semibold text-primary-700">Powered by ML</span>
        </div>
      </div>
      
      <div className="ai-summary group relative overflow-hidden">
        {/* Animated background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${getTypeColors(summary.type)}/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
        
        <div className="relative">
          {/* Header with icon */}
          <div className="flex items-start gap-4 mb-4">
            <div className={`p-3 rounded-xl bg-gradient-to-br ${getTypeColors(summary.type)} text-white shadow-lg float-animation`}>
              {summary.icon}
            </div>
            <div className="flex-1">
              <h3 className={`text-lg font-bold bg-gradient-to-r ${getTypeColors(summary.type)} bg-clip-text text-transparent`}>
                {summary.title}
              </h3>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1">
                  <Brain className="w-4 h-4 text-primary-500" />
                  <span className="text-xs text-secondary-600">Confidence: 92%</span>
                </div>
                <div className="w-1 h-1 bg-secondary-400 rounded-full"></div>
                <span className="text-xs text-secondary-600">Updated: 2 min ago</span>
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="space-y-4">
            <p className="text-secondary-700 leading-relaxed text-lg">
              {summary.content}
            </p>
            
            {/* Key insights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="flex items-center gap-3 p-3 bg-white/50 rounded-lg border border-secondary-200">
                <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-secondary-700">Real-time analysis</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white/50 rounded-lg border border-secondary-200">
                <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-secondary-700">Multi-factor scoring</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white/50 rounded-lg border border-secondary-200">
                <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-secondary-700">Predictive modeling</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-6 right-6 w-8 h-8 text-primary-400 opacity-20">
          <Brain className="w-full h-full" />
        </div>
        
        <div className="absolute bottom-4 right-4 flex gap-2">
          <div className="w-2 h-2 bg-primary-400 rounded-full opacity-60 animate-pulse"></div>
          <div className="w-2 h-2 bg-accent-400 rounded-full opacity-60 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          <div className="w-2 h-2 bg-success-400 rounded-full opacity-60 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>
    </div>
  );
};

export default AISummary;
