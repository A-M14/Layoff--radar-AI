import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import RiskAnalysis from './pages/RiskAnalysis';
import CompanyComparison from './pages/CompanyComparison';
import WhatIfSimulation from './pages/WhatIfSimulation';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import ActivityLog from './pages/ActivityLog';
import AdvancedAnalytics from './pages/AdvancedAnalytics';
import IntelligentInsights from './components/IntelligentInsights';
import PredictiveAnalytics from './components/PredictiveAnalytics';
import Personalization from './components/Personalization';
import CollaborationTools from './components/CollaborationTools';
import AdvancedAlerts from './components/AdvancedAlerts';
import MarketIntelligence from './components/MarketIntelligence';
import IndustryInsights from './components/IndustryInsights';
import ImplementationRoadmap from './components/ImplementationRoadmap';
import InnovationLab from './components/InnovationLab';

function App() {
  const [activeTab, setActiveTab] = useState('analysis');

  const renderContent = () => {
    switch (activeTab) {
      case 'analysis':
        return <RiskAnalysis />;
      case 'comparison':
        return <CompanyComparison />;
      case 'simulation':
        return <WhatIfSimulation />;
      case 'advanced':
        return <AdvancedAnalytics />;
      case 'ai-insights':
        return <IntelligentInsights />;
      case 'predictive':
        return <PredictiveAnalytics />;
      case 'personalization':
        return <Personalization />;
      case 'collaboration':
        return <CollaborationTools />;
      case 'advanced-alerts':
        return <AdvancedAlerts />;
      case 'market-intelligence':
        return <MarketIntelligence />;
      case 'industry-insights':
        return <IndustryInsights />;
      case 'implementation-roadmap':
        return <ImplementationRoadmap />;
      case 'innovation-lab':
        return <InnovationLab />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'activity':
        return <ActivityLog />;
      default:
        return <RiskAnalysis />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-secondary-50 to-primary-50">
      {/* Background decoration */}
      <div 
        className="fixed inset-0 opacity-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230ea5e9' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      ></div>
      
      <div className="relative z-10">
        <Header />
        <div className="flex">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          <main className="flex-1 p-8 animate-fade-in">
            <div className="max-w-7xl mx-auto">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
      
      {/* Floating decorative elements */}
      <div className="fixed top-20 right-10 w-20 h-20 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full opacity-10 blur-xl animate-float"></div>
      <div className="fixed bottom-20 left-10 w-32 h-32 bg-gradient-to-br from-accent-400 to-primary-400 rounded-full opacity-10 blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="fixed top-1/2 right-1/4 w-16 h-16 bg-gradient-to-br from-success-400 to-primary-400 rounded-full opacity-10 blur-xl animate-float" style={{ animationDelay: '4s' }}></div>
    </div>
  );
}

export default App;
