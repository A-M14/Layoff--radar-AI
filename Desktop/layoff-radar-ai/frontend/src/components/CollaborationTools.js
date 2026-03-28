import React, { useState, useEffect } from 'react';
import { Users, MessageCircle, Share2, Shield, Eye, EyeOff, Link, Copy, Download, Plus, X, Edit3, UserPlus, Lock, Unlock, Clock, CheckCircle } from 'lucide-react';
import { layoffService } from '../services/layoffService';

const CollaborationTools = ({ companyData }) => {
  const [activeTab, setActiveTab] = useState('workspaces');
  const [workspaces, setWorkspaces] = useState([]);
  const [currentWorkspace, setCurrentWorkspace] = useState(null);
  const [annotations, setAnnotations] = useState([]);
  const [sharedReports, setSharedReports] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [userRole, setUserRole] = useState('analyst');

  // Mock data generation
  const generateWorkspaces = () => {
    return [
      {
        id: 1,
        name: 'Tech Sector Analysis',
        description: 'Comprehensive analysis of technology companies',
        owner: 'John Doe',
        members: 5,
        created: '2024-03-20',
        lastModified: '2024-03-26',
        isPublic: false,
        permissions: {
          view: true,
          edit: true,
          share: true,
          export: true
        }
      },
      {
        id: 2,
        name: 'Portfolio Risk Dashboard',
        description: 'Shared dashboard for investment team',
        owner: 'Jane Smith',
        members: 8,
        created: '2024-03-15',
        lastModified: '2024-03-25',
        isPublic: false,
        permissions: {
          view: true,
          edit: false,
          share: true,
          export: true
        }
      },
      {
        id: 3,
        name: 'Executive Summary',
        description: 'High-level overview for leadership',
        owner: 'Mike Johnson',
        members: 3,
        created: '2024-03-10',
        lastModified: '2024-03-24',
        isPublic: true,
        permissions: {
          view: true,
          edit: false,
          share: true,
          export: true
        }
      }
    ];
  };

  const generateAnnotations = () => {
    return [
      {
        id: 1,
        author: 'John Doe',
        timestamp: '2024-03-26 10:30 AM',
        company: 'Apple Inc.',
        type: 'note',
        content: 'Increased risk due to recent leadership changes. Monitor closely.',
        position: { x: 45, y: 120 },
        isResolved: false
      },
      {
        id: 2,
        author: 'Jane Smith',
        timestamp: '2024-03-26 09:45 AM',
        company: 'Microsoft Corp.',
        type: 'alert',
        content: 'Stock volatility spike detected. Recommend immediate review.',
        position: { x: 120, y: 80 },
        isResolved: true
      },
      {
        id: 3,
        author: 'Mike Johnson',
        timestamp: '2024-03-25 03:20 PM',
        company: 'Google Inc.',
        type: 'insight',
        content: 'Strong fundamentals despite market uncertainty. Good long-term hold.',
        position: { x: 75, y: 200 },
        isResolved: false
      },
      {
        id: 4,
        author: 'Sarah Wilson',
        timestamp: '2024-03-24 11:15 AM',
        company: 'Amazon Inc.',
        type: 'question',
        content: 'Should we increase position based on current analysis?',
        position: { x: 200, y: 150 },
        isResolved: false
      }
    ];
  };

  const generateSharedReports = () => {
    return [
      {
        id: 1,
        title: 'Q1 2024 Tech Sector Risk Analysis',
        description: 'Comprehensive risk analysis of technology sector companies',
        author: 'John Doe',
        created: '2024-03-26',
        shared: '2024-03-26',
        link: 'https://layoff-risk.ai/shared/abc123',
        permissions: {
          canEdit: false,
          canComment: true,
          canExport: true,
          expires: '2024-04-26'
        },
        views: 15,
        comments: 3,
        isPublic: false
      },
      {
        id: 2,
        title: 'Portfolio Risk Dashboard - Weekly',
        description: 'Weekly risk dashboard for investment team',
        author: 'Jane Smith',
        created: '2024-03-25',
        shared: '2024-03-25',
        link: 'https://layoff-risk.ai/shared/def456',
        permissions: {
          canEdit: true,
          canComment: true,
          canExport: true,
          expires: '2024-04-25'
        },
        views: 8,
        comments: 1,
        isPublic: false
      },
      {
        id: 3,
        title: 'Executive Summary - March 2024',
        description: 'Monthly executive summary for board review',
        author: 'Mike Johnson',
        created: '2024-03-24',
        shared: '2024-03-24',
        link: 'https://layoff-risk.ai/public/ghi789',
        permissions: {
          canEdit: false,
          canComment: false,
          canExport: true,
          expires: '2024-04-24'
        },
        views: 45,
        comments: 0,
        isPublic: true
      }
    ];
  };

  const generateTeamMembers = () => {
    return [
      {
        id: 1,
        name: 'John Doe',
        email: 'john.doe@company.com',
        role: 'admin',
        avatar: 'JD',
        status: 'active',
        lastActive: '2024-03-26 10:30 AM',
        permissions: ['view', 'edit', 'share', 'export', 'admin']
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane.smith@company.com',
        role: 'analyst',
        avatar: 'JS',
        status: 'active',
        lastActive: '2024-03-26 09:45 AM',
        permissions: ['view', 'edit', 'share', 'export']
      },
      {
        id: 3,
        name: 'Mike Johnson',
        email: 'mike.johnson@company.com',
        role: 'viewer',
        avatar: 'MJ',
        status: 'active',
        lastActive: '2024-03-25 03:20 PM',
        permissions: ['view', 'share']
      },
      {
        id: 4,
        name: 'Sarah Wilson',
        email: 'sarah.wilson@company.com',
        role: 'analyst',
        avatar: 'SW',
        status: 'active',
        lastActive: '2024-03-24 11:15 AM',
        permissions: ['view', 'edit', 'share', 'export']
      }
    ];
  };

  useEffect(() => {
    setWorkspaces(generateWorkspaces());
    setAnnotations(generateAnnotations());
    setSharedReports(generateSharedReports());
    setTeamMembers(generateTeamMembers());
    setCurrentWorkspace(generateWorkspaces()[0]);
  }, []);

  const createWorkspace = () => {
    const newWorkspace = {
      id: Date.now(),
      name: 'New Workspace',
      description: 'Custom workspace for team collaboration',
      owner: 'Current User',
      members: 1,
      created: new Date().toLocaleDateString(),
      lastModified: new Date().toLocaleDateString(),
      isPublic: false,
      permissions: {
        view: true,
        edit: true,
        share: true,
        export: true
      }
    };
    setWorkspaces([newWorkspace, ...workspaces]);
    setCurrentWorkspace(newWorkspace);
  };

  const addAnnotation = (company, type, content) => {
    const newAnnotation = {
      id: Date.now(),
      author: 'Current User',
      timestamp: new Date().toLocaleString(),
      company: company,
      type: type,
      content: content,
      position: { x: Math.random() * 200 + 50, y: Math.random() * 200 + 50 },
      isResolved: false
    };
    setAnnotations([newAnnotation, ...annotations]);
  };

  const resolveAnnotation = (id) => {
    setAnnotations(annotations.map(ann => 
      ann.id === id ? { ...ann, isResolved: true } : ann
    ));
  };

  const shareReport = (reportId) => {
    const report = sharedReports.find(r => r.id === reportId);
    if (report) {
      navigator.clipboard.writeText(report.link);
      // Show success message
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return <Shield className="w-4 h-4" />;
      case 'analyst': return <Edit3 className="w-4 h-4" />;
      case 'viewer': return <Eye className="w-4 h-4" />;
      default: return <User className="w-4 h-4" />;
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'text-danger-600 bg-danger-50';
      case 'analyst': return 'text-primary-600 bg-primary-50';
      case 'viewer': return 'text-success-600 bg-success-50';
      default: return 'text-secondary-600 bg-secondary-50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <Users className="w-5 h-5 text-primary-600" />
          Collaboration Tools
        </h3>
        <div className="text-sm text-secondary-600">
          Team workspaces and sharing capabilities
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-secondary-100 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('workspaces')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'workspaces' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Users className="w-4 h-4 inline mr-2" />
          Team Workspaces
        </button>
        <button
          onClick={() => setActiveTab('annotations')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'annotations' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <MessageCircle className="w-4 h-4 inline mr-2" />
          Annotations
        </button>
        <button
          onClick={() => setActiveTab('sharing')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'sharing' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Share2 className="w-4 h-4 inline mr-2" />
          Report Sharing
        </button>
        <button
          onClick={() => setActiveTab('permissions')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'permissions' 
              ? 'bg-white text-primary-700 shadow-sm' 
              : 'text-secondary-600 hover:text-secondary-900'
          }`}
        >
          <Shield className="w-4 h-4 inline mr-2" />
          Role-Based Access
        </button>
      </div>

      {/* Team Workspaces */}
      {activeTab === 'workspaces' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-secondary-900 flex items-center gap-2">
              <Users className="w-4 h-4" />
              Team Workspaces ({workspaces.length})
            </h4>
            <button
              onClick={createWorkspace}
              className="btn-primary flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Create Workspace
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {workspaces.map((workspace) => (
              <div
                key={workspace.id}
                onClick={() => setCurrentWorkspace(workspace)}
                className={`p-4 bg-white border-2 rounded-xl cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg ${
                  currentWorkspace?.id === workspace.id ? 'border-primary-500 bg-primary-50' : 'border-secondary-200'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h5 className="font-semibold text-secondary-900">{workspace.name}</h5>
                    <p className="text-sm text-secondary-600">{workspace.description}</p>
                  </div>
                  {workspace.isPublic && (
                    <div className="flex items-center gap-1 px-2 py-1 bg-success-100 rounded-full">
                      <Eye className="w-3 h-3 text-success-600" />
                      <span className="text-xs text-success-700">Public</span>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center justify-between text-sm text-secondary-600 mb-3">
                  <span>Owner: {workspace.owner}</span>
                  <span>•</span>
                  <span>{workspace.members} members</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span>Created: {workspace.created}</span>
                  <span>•</span>
                  <span>Modified: {workspace.lastModified}</span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-secondary-200">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-secondary-600" />
                    <span className="text-sm text-secondary-600">
                      {workspace.members} collaborators
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-secondary-600" />
                    <span className="text-sm text-secondary-600">
                      {workspace.permissions.share ? 'Sharing enabled' : 'Private'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Annotation System */}
      {activeTab === 'annotations' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-secondary-900 flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Annotations & Notes ({annotations.length})
            </h4>
            <div className="text-sm text-secondary-600">
              {annotations.filter(a => !a.isResolved).length} unresolved
            </div>
          </div>

          {/* Add Annotation */}
          <div className="content-card">
            <h5 className="font-semibold text-secondary-900 mb-4">Add Annotation</h5>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <select
                className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
                placeholder="Select company"
              >
                <option value="">Select company...</option>
                <option value="Apple Inc.">Apple Inc.</option>
                <option value="Microsoft Corp.">Microsoft Corp.</option>
                <option value="Google Inc.">Google Inc.</option>
                <option value="Amazon Inc.">Amazon Inc.</option>
              </select>
              <select
                className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
                placeholder="Type"
              >
                <option value="">Select type...</option>
                <option value="note">Note</option>
                <option value="alert">Alert</option>
                <option value="insight">Insight</option>
                <option value="question">Question</option>
                <option value="recommendation">Recommendation</option>
              </select>
              <textarea
                className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm md:col-span-2"
                placeholder="Add your annotation..."
                rows="2"
              />
              <button
                onClick={() => addAnnotation('Apple Inc.', 'note', 'Test annotation')}
                className="btn-primary"
              >
                <Plus className="w-4 h-4 inline mr-2" />
                Add
              </button>
            </div>
          </div>

          {/* Annotations List */}
          <div className="space-y-4">
            {annotations.map((annotation) => (
              <div
                key={annotation.id}
                className={`p-4 bg-secondary-50 rounded-lg border-l-4 ${
                  annotation.isResolved ? 'border-success-500' : 'border-warning-500'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-secondary-900">{annotation.author}</span>
                      <span className="text-xs text-secondary-600">{annotation.timestamp}</span>
                      <span className="px-2 py-1 bg-secondary-100 rounded-full text-xs font-medium text-secondary-700">
                        {annotation.type}
                      </span>
                    </div>
                    <div className="text-sm text-secondary-600 mb-2">
                      <strong>{annotation.company}:</strong> {annotation.content}
                    </div>
                    {annotation.isResolved && (
                      <div className="flex items-center gap-2 text-sm text-success-600">
                        <CheckCircle className="w-4 h-4" />
                        <span>Resolved</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {!annotation.isResolved && (
                      <button
                        onClick={() => resolveAnnotation(annotation.id)}
                        className="p-2 hover:bg-secondary-200 rounded-lg transition-colors"
                      >
                        <CheckCircle className="w-4 h-4 text-success-600" />
                      </button>
                    )}
                    <button
                      className="p-2 hover:bg-secondary-200 rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4 text-secondary-600" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Report Sharing */}
      {activeTab === 'sharing' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-secondary-900 flex items-center gap-2">
              <Share2 className="w-4 h-4" />
              Shared Reports ({sharedReports.length})
            </h4>
            <div className="text-sm text-secondary-600">
              {sharedReports.filter(r => !r.isPublic).length} private • {sharedReports.filter(r => r.isPublic).length} public
            </div>
          </div>

          <div className="space-y-4">
            {sharedReports.map((report) => (
              <div key={report.id} className="p-4 bg-white border border-secondary-200 rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h5 className="font-semibold text-secondary-900">{report.title}</h5>
                    <p className="text-sm text-secondary-600">{report.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {report.isPublic && (
                      <div className="flex items-center gap-1 px-2 py-1 bg-success-100 rounded-full">
                      <Eye className="w-3 h-3 text-success-600" />
                      <span className="text-xs text-success-700">Public</span>
                    </div>
                  )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm text-secondary-600 mb-3">
                  <span>Author: {report.author}</span>
                  <span>•</span>
                  <span>Shared: {report.shared}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-secondary-600 mb-3">
                  <span>Views: {report.views}</span>
                  <span>•</span>
                  <span>Comments: {report.comments}</span>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-xs text-secondary-600">
                    <span>Expires: {report.expires}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      report.permissions.canEdit ? 'bg-success-100 text-success-700' : 'bg-secondary-100 text-secondary-700'
                    }`}>
                      {report.permissions.canEdit ? 'Can Edit' : 'View Only'}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      report.permissions.canComment ? 'bg-primary-100 text-primary-700' : 'bg-secondary-100 text-secondary-700'
                    }`}>
                      {report.permissions.canComment ? 'Can Comment' : 'No Comments'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => shareReport(report.id)}
                    className="btn-secondary flex items-center gap-2"
                  >
                    <Link className="w-4 h-4" />
                    Copy Link
                  </button>
                  <button
                    className="btn-secondary flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Export
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Role-Based Access */}
      {activeTab === 'permissions' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-secondary-900 flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Role-Based Access Control
            </h4>
            <div className="text-sm text-secondary-600">
              Manage team permissions and access levels
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Current User Role */}
            <div className="content-card">
              <h5 className="font-semibold text-secondary-900 mb-4">Current Role</h5>
              <div className="flex items-center gap-3 p-4 bg-secondary-50 rounded-lg">
                {getRoleIcon(userRole)}
                <div>
                  <div className="font-medium text-secondary-900 capitalize">{userRole}</div>
                  <div className="text-sm text-secondary-600">Current user role</div>
                </div>
              </div>
              <div className="text-sm text-secondary-600 mt-3">
                <strong>Permissions:</strong> {teamMembers.find(m => m.email === 'current.user@company.com')?.permissions?.join(', ') || 'view, edit, share, export'}
              </div>
            </div>

            {/* Team Members */}
            <div className="content-card">
              <h5 className="font-semibold text-secondary-900 mb-4">Team Members ({teamMembers.length})</h5>
              <div className="space-y-3">
                {teamMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${getRoleColor(member.role)}`}>
                        {member.avatar}
                      </div>
                      <div>
                        <div className="font-medium text-secondary-900">{member.name}</div>
                        <div className="text-sm text-secondary-600">{member.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getRoleIcon(member.role)}
                      <span className="text-sm font-medium capitalize">{member.role}</span>
                      <span className={`w-2 h-2 rounded-full ${
                        member.status === 'active' ? 'bg-success-500' : 'bg-secondary-400'
                      }`}></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Role Management */}
          <div className="content-card">
            <h5 className="font-semibold text-secondary-900 mb-4">Role Permissions</h5>
            <div className="space-y-4">
              <div className="p-4 bg-secondary-50 rounded-lg">
                <div className="flex items-center gap-3 mb-2">
                  <Shield className="w-5 h-5 text-danger-600" />
                  <div>
                    <div className="font-medium text-danger-900">Admin</div>
                    <div className="text-sm text-danger-600">Full access to all features</div>
                  </div>
                </div>
                <div className="text-sm text-secondary-600">
                  View, Edit, Share, Export, Admin functions, User management
                </div>
              </div>

              <div className="p-4 bg-secondary-50 rounded-lg">
                <div className="flex items-center gap-3 mb-2">
                  <Edit3 className="w-5 h-5 text-primary-600" />
                  <div>
                    <div className="font-medium text-primary-900">Analyst</div>
                    <div className="text-sm text-primary-600">Can analyze and edit content</div>
                  </div>
                </div>
                <div className="text-sm text-secondary-600">
                  View, Edit, Share, Export
                </div>
              </div>

              <div className="p-4 bg-secondary-50 rounded-lg">
                <div className="flex items-center gap-3 mb-2">
                  <Eye className="w-5 h-5 text-success-600" />
                  <div>
                    <div className="font-medium text-success-900">Viewer</div>
                    <div className="text-sm text-success-600">Read-only access</div>
                  </div>
                </div>
                <div className="text-sm text-secondary-600">
                  View, Share, Export
                </div>
              </div>
            </div>

            {/* Permission Matrix */}
            <div className="mt-6">
              <h5 className="font-medium text-secondary-900 mb-3">Permission Matrix</h5>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-secondary-200">
                  <thead className="bg-secondary-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                        Feature
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                        Admin
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                        Analyst
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                        Viewer
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-secondary-200">
                    <tr>
                      <td className="px-4 py-2 text-sm text-secondary-900">View Analytics</td>
                      <td className="px-4 py-2 text-center">
                        <CheckCircle className="w-4 h-4 text-success-600 mx-auto" />
                      </td>
                      <td className="px-4 py-2 text-center">
                        <CheckCircle className="w-4 h-4 text-success-600 mx-auto" />
                      </td>
                      <td className="px-4 py-2 text-center">
                        <CheckCircle className="w-4 h-4 text-success-600 mx-auto" />
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm text-secondary-900">Edit Content</td>
                      <td className="px-4 py-2 text-center">
                        <CheckCircle className="w-4 h-4 text-success-600 mx-auto" />
                      </td>
                      <td className="px-4 py-2 text-center">
                        <CheckCircle className="w-4 h-4 text-success-600 mx-auto" />
                      </td>
                      <td className="px-4 py-2 text-center">
                        <X className="w-4 h-4 text-danger-600 mx-auto" />
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm text-secondary-900">Share Reports</td>
                      <td className="px-4 py-2 text-center">
                        <CheckCircle className="w-4 h-4 text-success-600 mx-auto" />
                      </td>
                      <td className="px-4 py-2 text-center">
                        <CheckCircle className="w-4 h-4 text-success-600 mx-auto" />
                      </td>
                      <td className="px-4 py-2 text-center">
                        <CheckCircle className="w-4 h-4 text-success-600 mx-auto" />
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm text-secondary-900">Export Data</td>
                      <td className="px-4 py-2 text-center">
                        <CheckCircle className="w-4 h-4 text-success-600 mx-auto" />
                      </td>
                      <td className="px-4 py-2 text-center">
                        <CheckCircle className="w-4 h-4 text-success-600 mx-auto" />
                      </td>
                      <td className="px-4 py-2 text-center">
                        <CheckCircle className="w-4 h-4 text-success-600 mx-auto" />
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm text-secondary-900">User Management</td>
                      <td className="px-4 py-2 text-center">
                        <CheckCircle className="w-4 h-4 text-success-600 mx-auto" />
                      </td>
                      <td className="px-4 py-2 text-center">
                        <X className="w-4 h-4 text-danger-600 mx-auto" />
                      </td>
                      <td className="px-4 py-2 text-center">
                        <X className="w-4 h-4 text-danger-600 mx-auto" />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollaborationTools;
