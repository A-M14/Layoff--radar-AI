import React, { useState } from 'react';
import { Brain, BarChart3, TrendingUp, Globe, Users, MessageCircle, Briefcase, Settings, Target, AlertTriangle, FileText } from 'lucide-react';
import IndustryBenchmarking from '../components/IndustryBenchmarking';
import HistoricalTrendAnalysis from '../components/HistoricalTrendAnalysis';
import PredictiveForecasting from '../components/PredictiveForecasting';
import EconomicIndicators from '../components/EconomicIndicators';
import SocialMediaSentiment from '../components/SocialMediaSentiment';
import JobPostingAnalysis from '../components/JobPostingAnalysis';
import InteractiveDashboard from '../components/InteractiveDashboard';
import HeatMaps from '../components/HeatMaps';
import TimeSeriesComparisons from '../components/TimeSeriesComparisons';
import RiskScenarios from '../components/RiskScenarios';
import CandlestickCharts from '../components/CandlestickCharts';
import NetworkGraphs from '../components/NetworkGraphs';
import SankeyDiagrams from '../components/SankeyDiagrams';
import ThreeDRiskLandscapes from '../components/ThreeDRiskLandscapes';
import IntelligentInsights from '../components/IntelligentInsights';
import PredictiveAnalytics from '../components/PredictiveAnalytics';

const AdvancedAnalytics = () => {
  const [activeSection, setActiveSection] = useState('benchmarking');
  const [companyData, setCompanyData] = useState({
    riskScore: 45,
    layoffRate: 3.5,
    growthRate: 7.2,
    marketCap: 950
  });

  const sections = [
    // Core Analytics Features
    {
      id: 'benchmarking',
      name: 'Industry Benchmarking',
      icon: <BarChart3 className="w-4 h-4" />,
      description: 'Compare against industry averages',
      component: IndustryBenchmarking
    },
    {
      id: 'trends',
      name: 'Historical Trends',
      icon: <TrendingUp className="w-4 h-4" />,
      description: '6-month to 2-year analysis',
      component: HistoricalTrendAnalysis
    },
    {
      id: 'forecasting',
      name: 'Predictive Forecasting',
      icon: <Brain className="w-4 h-4" />,
      description: 'ML-powered risk predictions',
      component: PredictiveForecasting
    },
    {
      id: 'economic',
      name: 'Economic Indicators',
      icon: <Globe className="w-4 h-4" />,
      description: 'GDP, unemployment, inflation',
      component: EconomicIndicators
    },
    {
      id: 'social',
      name: 'Social Media Sentiment',
      icon: <MessageCircle className="w-4 h-4" />,
      description: 'Twitter, Reddit, LinkedIn analysis',
      component: SocialMediaSentiment
    },
    {
      id: 'jobs',
      name: 'Job Posting Analysis',
      icon: <Briefcase className="w-4 h-4" />,
      description: 'Hiring trends and patterns',
      component: JobPostingAnalysis
    },
    
    // Enhanced Visualization Features
    {
      id: 'dashboard',
      name: 'Interactive Dashboard',
      icon: <BarChart3 className="w-4 h-4" />,
      description: 'Drag-and-drop dashboard builder',
      component: InteractiveDashboard
    },
    {
      id: 'heatmap',
      name: 'Heat Maps',
      icon: <Globe className="w-4 h-4" />,
      description: 'Geographic risk visualization',
      component: HeatMaps
    },
    {
      id: 'timeseries',
      name: 'Time Series',
      icon: <TrendingUp className="w-4 h-4" />,
      description: 'Multi-company timeline views',
      component: TimeSeriesComparisons
    },
    {
      id: 'scenarios',
      name: 'Risk Scenarios',
      icon: <Target className="w-4 h-4" />,
      description: 'Best/worst case modeling',
      component: RiskScenarios
    },
    {
      id: 'candlestick',
      name: 'Candlestick Charts',
      icon: <BarChart3 className="w-4 h-4" />,
      description: 'Stock performance with risk overlay',
      component: CandlestickCharts
    },
    {
      id: 'network',
      name: 'Network Graphs',
      icon: <Users className="w-4 h-4" />,
      description: 'Company relationship mapping',
      component: NetworkGraphs
    },
    {
      id: 'sankey',
      name: 'Sankey Diagrams',
      icon: <Globe className="w-4 h-4" />,
      description: 'Risk factor flow visualization',
      component: SankeyDiagrams
    },
    {
      id: '3d-landscape',
      name: '3D Risk Landscape',
      icon: <BarChart3 className="w-4 h-4" />,
      description: 'Multi-dimensional assessment',
      component: ThreeDRiskLandscapes
    },
    
    // AI & Machine Learning Features
    {
      id: 'intelligent-insights',
      name: 'Intelligent Insights',
      icon: <Brain className="w-4 h-4" />,
      description: 'AI-powered analysis and recommendations',
      component: IntelligentInsights
    },
    {
      id: 'predictive-analytics',
      name: 'Predictive Analytics',
      icon: <Target className="w-4 h-4" />,
      description: 'Early warning and contagion modeling',
      component: PredictiveAnalytics
    }
  ];

  const ActiveComponent = sections.find(s => s.id === activeSection)?.component;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
          <Brain className="w-6 h-6" />
          Advanced Analytics & AI Intelligence Platform
        </h1>
        <p className="text-gray-600 text-lg">Comprehensive analytics with AI-powered insights and predictive modeling</p>
        <p className="text-gray-600 mt-2">
          Deep dive into comprehensive risk analysis with advanced ML models and real-time data sources
        </p>
      </div>

      {/* Section Navigation */}
      <div className="content-card">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                activeSection === section.id
                  ? 'border-primary-500 bg-primary-50 shadow-lg'
                  : 'border-secondary-200 hover:border-primary-300 hover:bg-secondary-50'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${
                  activeSection === section.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-secondary-100 text-secondary-600'
                }`}>
                  {section.icon}
                </div>
                <div className="font-semibold text-secondary-900">{section.name}</div>
              </div>
              <div className="text-sm text-secondary-600">{section.description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Active Component */}
      <div className="animate-fade-in">
        {ActiveComponent && <ActiveComponent companyData={companyData} />}
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-primary-600" />
            <div className="kpi-label">Data Points</div>
          </div>
          <div className="kpi-value text-2xl">2.4M</div>
          <div className="text-sm text-secondary-600">Analyzed</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-4 h-4 text-accent-600" />
            <div className="kpi-label">ML Models</div>
          </div>
          <div className="kpi-value text-2xl">12</div>
          <div className="text-sm text-secondary-600">Active</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-success-600" />
            <div className="kpi-label">Accuracy</div>
          </div>
          <div className="kpi-value text-2xl">94.2%</div>
          <div className="text-sm text-secondary-600">Avg. Model</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-warning-600" />
            <div className="kpi-label">Companies</div>
          </div>
          <div className="kpi-value text-2xl">8.5K</div>
          <div className="text-sm text-secondary-600">Tracked</div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedAnalytics;
