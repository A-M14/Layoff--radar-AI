import React from 'react';
import { Brain, TrendingUp, Activity, Sparkles } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-secondary-200/50 shadow-sm relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-transparent to-accent-500/5"></div>
      
      <div className="relative px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            {/* Logo with enhanced design */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
              <div className="relative p-3 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl shadow-lg">
                <Brain className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <div className="space-y-1">
              <h1 className="text-3xl font-bold gradient-text">
                Layoff Risk Intelligence Platform
              </h1>
              <p className="text-secondary-600 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent-500" />
                Real-time workforce risk analysis powered by AI
              </p>
            </div>
          </div>
          
          {/* Status indicator with enhanced design */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 px-4 py-2 bg-success-50 border border-success-200 rounded-xl">
              <TrendingUp className="w-4 h-4 text-success-600" />
              <span className="text-sm font-medium text-success-700">Live Data</span>
              <div className="relative">
                <div className="w-2 h-2 bg-success-500 rounded-full"></div>
                <div className="absolute inset-0 w-2 h-2 bg-success-500 rounded-full animate-ping"></div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 px-4 py-2 bg-primary-50 border border-primary-200 rounded-xl">
              <Activity className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-medium text-primary-700">System Active</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
