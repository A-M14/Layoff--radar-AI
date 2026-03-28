import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Network, Users, Building2, TrendingUp, TrendingDown, Activity, AlertTriangle, Search, Filter } from 'lucide-react';

const NetworkGraphs = ({ companyData }) => {
  const [selectedCompany, setSelectedCompany] = useState('Apple Inc.');
  const [relationshipType, setRelationshipType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredNode, setHoveredNode] = useState(null);

  const canvasRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  // Mock network data
  const companies = [
    { id: 'apple', name: 'Apple Inc.', industry: 'Technology', riskScore: 45, size: 100, x: 400, y: 300 },
    { id: 'microsoft', name: 'Microsoft Corp.', industry: 'Technology', riskScore: 38, size: 85, x: 200, y: 200 },
    { id: 'google', name: 'Alphabet Inc.', industry: 'Technology', riskScore: 52, size: 90, x: 600, y: 200 },
    { id: 'amazon', name: 'Amazon Inc.', industry: 'E-commerce', riskScore: 55, size: 95, x: 300, y: 400 },
    { id: 'tesla', name: 'Tesla Inc.', industry: 'Automotive', riskScore: 68, size: 60, x: 500, y: 400 },
    { id: 'meta', name: 'Meta Platforms', industry: 'Social Media', riskScore: 62, size: 75, x: 150, y: 350 },
    { id: 'netflix', name: 'Netflix Inc.', industry: 'Entertainment', riskScore: 41, size: 50, x: 650, y: 350 },
    { id: 'nvidia', name: 'NVIDIA Corp.', industry: 'Semiconductor', riskScore: 35, size: 70, x: 250, y: 450 },
    { id: 'intel', name: 'Intel Corp.', industry: 'Semiconductor', riskScore: 58, size: 65, x: 550, y: 450 },
    { id: 'adobe', name: 'Adobe Inc.', industry: 'Software', riskScore: 33, size: 45, x: 350, y: 150 },
    { id: 'salesforce', name: 'Salesforce', industry: 'Software', riskScore: 29, size: 55, x: 450, y: 150 },
    { id: 'oracle', name: 'Oracle Corp.', industry: 'Software', riskScore: 48, size: 60, x: 200, y: 350 },
    { id: 'sap', name: 'SAP SE', industry: 'Software', riskScore: 42, size: 50, x: 600, y: 300 }
  ];

  const relationships = [
    { source: 'apple', target: 'microsoft', type: 'competition', strength: 0.8 },
    { source: 'apple', target: 'google', type: 'competition', strength: 0.9 },
    { source: 'apple', target: 'nvidia', type: 'supplier', strength: 0.7 },
    { source: 'apple', target: 'intel', type: 'supplier', strength: 0.6 },
    { source: 'microsoft', target: 'google', type: 'competition', strength: 0.7 },
    { source: 'microsoft', target: 'oracle', type: 'competition', strength: 0.8 },
    { source: 'microsoft', target: 'salesforce', type: 'partnership', strength: 0.6 },
    { source: 'google', target: 'nvidia', type: 'partnership', strength: 0.8 },
    { source: 'google', target: 'oracle', type: 'competition', strength: 0.5 },
    { source: 'google', target: 'adobe', type: 'partnership', strength: 0.7 },
    { source: 'amazon', target: 'tesla', type: 'partnership', strength: 0.5 },
    { source: 'amazon', target: 'netflix', type: 'partnership', strength: 0.6 },
    { source: 'amazon', target: 'oracle', type: 'competition', strength: 0.4 },
    { source: 'tesla', target: 'nvidia', type: 'supplier', strength: 0.9 },
    { source: 'meta', target: 'netflix', type: 'competition', strength: 0.8 },
    { source: 'meta', target: 'adobe', type: 'partnership', strength: 0.5 },
    { source: 'netflix', target: 'adobe', type: 'partnership', strength: 0.7 },
    { source: 'nvidia', target: 'intel', type: 'competition', strength: 0.9 },
    { source: 'intel', target: 'amd', type: 'competition', strength: 0.9 },
    { source: 'adobe', target: 'salesforce', type: 'partnership', strength: 0.4 },
    { source: 'salesforce', target: 'oracle', type: 'competition', strength: 0.6 },
    { source: 'oracle', target: 'sap', type: 'competition', strength: 0.7 }
  ];

  const getRelationshipColor = (type) => {
    switch (type) {
      case 'competition': return '#ef4444';
      case 'partnership': return '#22c55e';
      case 'supplier': return '#0ea5e9';
      case 'customer': return '#d946ef';
      default: return '#6b7280';
    }
  };

  const getNodeColor = (riskScore) => {
    if (riskScore >= 60) return '#ef4444';
    if (riskScore >= 40) return '#f59e0b';
    return '#22c55e';
  };

  const getRelationships = () => {
    if (relationshipType === 'all') return relationships;
    return relationships.filter(r => r.type === relationshipType);
  };

  const getConnectedNodes = (companyId) => {
    const connected = new Set([companyId]);
    relationships.forEach(r => {
      if (r.source === companyId) connected.add(r.target);
      if (r.target === companyId) connected.add(r.source);
    });
    return Array.from(connected);
  };

  const getNetworkStats = () => {
    const filteredRelationships = getRelationships();
    const connectedNodes = getConnectedNodes(selectedCompany.toLowerCase().replace(/\s+/g, ''));
    
    return {
      totalNodes: companies.length,
      connectedNodes: connectedNodes.length,
      totalRelationships: relationships.length,
      filteredRelationships: filteredRelationships.length,
      avgRiskScore: companies.reduce((sum, c) => sum + c.riskScore, 0) / companies.length
    };
  };

  useEffect(() => {
    const updateDimensions = () => {
      if (canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        setDimensions({ width: rect.width, height: rect.height });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const { width, height } = dimensions;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw relationships
    const filteredRelationships = getRelationships();
    const connectedNodes = getConnectedNodes(selectedCompany.toLowerCase().replace(/\s+/g, ''));
    
    filteredRelationships.forEach(rel => {
      const source = companies.find(c => c.id === rel.source);
      const target = companies.find(c => c.id === rel.target);
      
      if (source && target && connectedNodes.includes(source.id) && connectedNodes.includes(target.id)) {
        ctx.beginPath();
        ctx.moveTo(source.x, source.y);
        ctx.lineTo(target.x, target.y);
        ctx.strokeStyle = getRelationshipColor(rel.type);
        ctx.lineWidth = rel.strength * 3;
        ctx.globalAlpha = 0.6;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    });

    // Draw nodes
    connectedNodes.forEach(nodeId => {
      const company = companies.find(c => c.id === nodeId);
      if (!company) return;

      const isSelected = company.name === selectedCompany;
      const isHovered = hoveredNode === company.id;
      
      // Node circle
      ctx.beginPath();
      ctx.arc(company.x, company.y, company.size / 2, 0, 2 * Math.PI);
      ctx.fillStyle = getNodeColor(company.riskScore);
      ctx.fill();
      
      if (isSelected || isHovered) {
        ctx.strokeStyle = '#1e3a8a';
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      // Node label
      ctx.fillStyle = '#1f2937';
      ctx.font = isSelected ? 'bold 14px sans-serif' : '12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(company.name, company.x, company.y + company.size / 2 + 20);
      
      // Risk score
      ctx.font = '10px sans-serif';
      ctx.fillStyle = '#6b7280';
      ctx.fillText(`Risk: ${company.riskScore}`, company.x, company.y + company.size / 2 + 35);
    });
  }, [selectedCompany, relationshipType, hoveredNode, dimensions]);

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if click is on a node
    const clickedNode = companies.find(company => {
      const distance = Math.sqrt(Math.pow(x - company.x, 2) + Math.pow(y - company.y, 2));
      return distance <= company.size / 2;
    });

    if (clickedNode) {
      setSelectedCompany(clickedNode.name);
    }
  };

  const handleCanvasMouseMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if hover is on a node
    const hoveredNodeFound = companies.find(company => {
      const distance = Math.sqrt(Math.pow(x - company.x, 2) + Math.pow(y - company.y, 2));
      return distance <= company.size / 2;
    });

    setHoveredNode(hoveredNodeFound ? hoveredNodeFound.id : null);
  };

  const stats = getNetworkStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <Network className="w-5 h-5 text-primary-600" />
          Company Relationship Network
        </h3>
        <div className="text-sm text-secondary-600">
          {stats.totalNodes} companies • {stats.totalRelationships} relationships
        </div>
      </div>

      {/* Network Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Building2 className="w-4 h-4 text-primary-600" />
            <div className="kpi-label">Total Companies</div>
          </div>
          <div className="kpi-value text-2xl">{stats.totalNodes}</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-accent-600" />
            <div className="kpi-label">Connected to {selectedCompany}</div>
          </div>
          <div className="kpi-value text-2xl">{stats.connectedNodes}</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-warning-600" />
            <div className="kpi-label">Relationships</div>
          </div>
          <div className="kpi-value text-2xl">{stats.filteredRelationships}</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-success-600" />
            <div className="kpi-label">Avg Risk Score</div>
          </div>
          <div className="kpi-value text-2xl">{stats.avgRiskScore.toFixed(1)}</div>
        </div>
      </div>

      {/* Controls */}
      <div className="content-card">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-secondary-700">Selected Company:</label>
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
            >
              {companies.map(company => (
                <option key={company.id} value={company.name}>{company.name}</option>
              ))}
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-secondary-600" />
            <label className="text-sm font-medium text-secondary-700">Relationship Type:</label>
            <select
              value={relationshipType}
              onChange={(e) => setRelationshipType(e.target.value)}
              className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
            >
              <option value="all">All Types</option>
              <option value="competition">Competition</option>
              <option value="partnership">Partnership</option>
              <option value="supplier">Supplier</option>
              <option value="customer">Customer</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-secondary-600" />
            <input
              type="text"
              placeholder="Search companies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Network Visualization */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Network Graph</h4>
        <div className="relative bg-gradient-to-br from-secondary-50 to-white rounded-xl p-4">
          <canvas
            ref={canvasRef}
            width={dimensions.width}
            height={dimensions.height}
            onClick={handleCanvasClick}
            onMouseMove={handleCanvasMouseMove}
            onMouseLeave={() => setHoveredNode(null)}
            className="cursor-pointer"
            style={{ width: '100%', height: '600px' }}
          />
          
          {/* Legend */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg border border-secondary-200">
            <h5 className="font-semibold text-sm text-secondary-900 mb-2">Relationship Types</h5>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-danger-500 rounded-full"></div>
                <span className="text-xs text-secondary-700">Competition</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-success-500 rounded-full"></div>
                <span className="text-xs text-secondary-700">Partnership</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
                <span className="text-xs text-secondary-700">Supplier</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-accent-500 rounded-full"></div>
                <span className="text-xs text-secondary-700">Customer</span>
              </div>
            </div>
          </div>
          
          {/* Risk Level Legend */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg border border-secondary-200">
            <h5 className="font-semibold text-sm text-secondary-900 mb-2">Risk Levels</h5>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-success-500 rounded-full"></div>
                <span className="text-xs text-secondary-700">Low (&lt;40)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-warning-500 rounded-full"></div>
                <span className="text-xs text-secondary-700">Medium (40-60)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-danger-500 rounded-full"></div>
                <span className="text-xs text-secondary-700">High (&gt;60)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Company Details */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Selected Company Analysis</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Company Information</h5>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-secondary-600">Name:</span>
                <span className="font-medium">{selectedCompany}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-600">Industry:</span>
                <span className="font-medium">
                  {companies.find(c => c.name === selectedCompany)?.industry}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-600">Risk Score:</span>
                <span className="font-medium">
                  {companies.find(c => c.name === selectedCompany)?.riskScore}
                </span>
              </div>
            </div>
          </div>
          
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Connected Companies</h5>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {getConnectedNodes(selectedCompany.toLowerCase().replace(/\s+/g, '')).map(nodeId => {
                const company = companies.find(c => c.id === nodeId);
                if (!company || company.name === selectedCompany) return null;
                
                return (
                  <div key={nodeId} className="flex items-center justify-between p-2 bg-secondary-50 rounded">
                    <span className="text-sm font-medium">{company.name}</span>
                    <span className="text-sm text-secondary-600">{company.industry}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Relationship Analysis */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Relationship Analysis</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Relationship Types</h5>
            <div className="space-y-2">
              {['competition', 'partnership', 'supplier', 'customer'].map(type => {
                const count = getRelationships().filter(r => r.type === type).length;
                return (
                  <div key={type} className="flex items-center justify-between p-2 bg-secondary-50 rounded">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getRelationshipColor(type) }}></div>
                      <span className="text-sm font-medium capitalize">{type}</span>
                    </div>
                    <span className="text-sm text-secondary-600">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Network Insights</h5>
            <div className="space-y-2 text-sm text-secondary-600">
              <p>• Companies with high risk scores tend to have more competitive relationships</p>
              <p>• Strong partnerships correlate with lower risk levels</p>
              <p>• Supply chain relationships create interconnected risk factors</p>
              <p>• Industry clusters show similar risk patterns</p>
            </div>
          </div>
          
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Risk Propagation</h5>
            <div className="space-y-2 text-sm text-secondary-600">
              <p>• Risk can propagate through competitive relationships</p>
              <p>• Strong partnerships may provide risk mitigation</p>
              <p>• Supply chain disruptions can affect multiple companies</p>
              <p>• Industry-wide events impact network clusters</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetworkGraphs;
