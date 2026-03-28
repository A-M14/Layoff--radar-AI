import React from 'react';
import { 
  Building2, 
  Scale, 
  Zap, 
  BarChart3, 
  FileText, 
  Settings,
  Trash2,
  Shield,
  TrendingUp,
  Brain,
  Target,
  AlertTriangle,
  Heart,
  Users,
  User,
  Bell,
  Globe,
  Lightbulb,
  Activity,
  PieChart,
  Database,
  Award,
  GraduationCap,
  Package,
  Rocket,
  Sparkles
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { 
      id: 'analysis', 
      label: 'Risk Analysis', 
      icon: Building2,
      description: 'Single company assessment'
    },
    { 
      id: 'comparison', 
      label: 'Company Comparison', 
      icon: Scale,
      description: 'Side-by-side analysis'
    },
    { 
      id: 'simulation', 
      label: 'What-If Simulation', 
      icon: Zap,
      description: 'Risk modeling'
    },
    { 
      id: 'advanced', 
      label: 'Advanced Analytics', 
      icon: Brain,
      description: 'ML-powered insights'
    },
    { 
      id: 'ai-insights', 
      label: 'AI Intelligence', 
      icon: Target,
      description: 'Intelligent analysis'
    },
    { 
      id: 'predictive', 
      label: 'Predictive Analytics', 
      icon: AlertTriangle,
      description: 'Early warning system'
    },
    { 
      id: 'personalization', 
      label: 'Personalization', 
      icon: Heart,
      description: 'Custom preferences'
    },
    { 
      id: 'collaboration', 
      label: 'Collaboration', 
      icon: Users,
      description: 'Team workspaces'
    },
    { 
      id: 'advanced-alerts', 
      label: 'Advanced Alerts', 
      icon: Bell,
      description: 'Smart notifications'
    },
    { 
      id: 'market-intelligence', 
      label: 'Market Intelligence', 
      icon: Globe,
      description: 'Competitor analysis'
    },
    { 
      id: 'industry-insights', 
      label: 'Industry Insights', 
      icon: Lightbulb,
      description: 'Sector analysis'
    },
    { 
      id: 'implementation-roadmap', 
      label: 'Implementation Roadmap', 
      icon: Rocket,
      description: 'Feature deployment plan'
    },
    { 
      id: 'innovation-lab', 
      label: 'Innovation Lab', 
      icon: Sparkles,
      description: 'Cutting-edge features'
    },
    { 
      id: 'analytics', 
      label: 'Analytics Dashboard', 
      icon: BarChart3,
      description: 'Performance metrics'
    },
    { 
      id: 'activity', 
      label: 'Activity Log', 
      icon: FileText,
      description: 'Audit trail'
    },
  ];

  return (
    <aside className="w-72 bg-white/80 backdrop-blur-md border-r border-secondary-200/50 min-h-screen relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-500/5 via-transparent to-accent-500/5"></div>
      
      <div className="relative p-6">
        {/* Navigation Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-bold gradient-text">Navigation</h2>
          </div>
          <p className="text-sm text-secondary-600">Explore platform features</p>
        </div>
        
        {/* Main Navigation */}
        <nav className="space-y-2 mb-8">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`sidebar-item w-full text-left group ${
                  activeTab === item.id ? 'active' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg transition-all duration-300 ${
                    activeTab === item.id 
                      ? 'bg-primary-100 text-primary-700' 
                      : 'bg-secondary-100 text-secondary-600 group-hover:bg-primary-100 group-hover:text-primary-700'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{item.label}</div>
                    <div className="text-xs text-secondary-500">{item.description}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Settings Section */}
        <div className="pt-8 border-t border-secondary-200">
          <div className="flex items-center gap-3 mb-6">
            <Settings className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-bold gradient-text">Settings</h2>
          </div>
          
          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500 focus:ring-2"
                defaultChecked={false}
              />
              <div className="flex-1">
                <div className="text-sm font-medium text-secondary-700">Auto-refresh data</div>
                <div className="text-xs text-secondary-500">Update metrics automatically</div>
              </div>
            </label>
            
            <button className="sidebar-item w-full text-danger-600 hover:bg-danger-50 group">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-danger-100 text-danger-600 group-hover:bg-danger-200">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">Clear History</div>
                  <div className="text-xs text-danger-500">Remove all activity logs</div>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Footer Stats */}
        <div className="mt-8 pt-8 border-t border-secondary-200">
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl p-4 border border-primary-200">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-semibold text-primary-700">System Status</span>
            </div>
            <div className="text-xs text-secondary-600">
              All systems operational • Response time: 12ms
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
