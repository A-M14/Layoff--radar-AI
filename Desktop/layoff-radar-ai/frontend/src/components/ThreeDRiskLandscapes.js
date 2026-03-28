import React, { useState, useMemo, useRef, useEffect } from 'react';
import { BarChart3, Activity, Target, TrendingUp, TrendingDown, Settings, RotateCw, ZoomIn, ZoomOut, Grid3x3, Eye, Maximize2, Minimize2, AlertTriangle } from 'lucide-react';

const ThreeDRiskLandscapes = ({ companyData }) => {
  const [selectedView, setSelectedView] = useState('overview');
  const [rotation, setRotation] = useState({ x: 0, y: 0, z: 0 });
  const [zoom, setZoom] = useState(1);
  const [selectedDimensions, setSelectedDimensions] = useState(['riskScore', 'timePrediction', 'economicImpact']);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  // Generate 3D landscape data
  const generateLandscapeData = () => {
    const companies = [
      { id: 'apple', name: 'Apple Inc.', x: -8, y: 0, z: 0, riskScore: 45, timePrediction: '2-4 months', economicImpact: 0.7, marketCap: 2800, color: '#000000' },
      { id: 'microsoft', name: 'Microsoft Corp.', x: 8, y: 3, z: -3, riskScore: 38, timePrediction: 'Low probability', economicImpact: 0.5, marketCap: 2500, color: '#00A4EF' },
      { id: 'google', name: 'Alphabet Inc.', x: 0, y: -3, z: 5, riskScore: 52, timePrediction: '1-2 months', economicImpact: 0.6, marketCap: 1800, color: '#4285F4' },
      { id: 'amazon', name: 'Amazon Inc.', x: -10, y: -6, z: 6, riskScore: 55, timePrediction: '3-4 months', economicImpact: 0.8, marketCap: 1600, color: '#FF9900' },
      { id: 'tesla', name: 'Tesla Inc.', x: 10, y: 0, z: -6, riskScore: 68, timePrediction: '1-2 months', economicImpact: 0.9, marketCap: 800, color: '#CC0000' },
      { id: 'meta', name: 'Meta Platforms', x: -3, y: 6, z: 3, riskScore: 62, timePrediction: '2-3 months', economicImpact: 0.7, marketCap: 900, color: '#1877F2' },
      { id: 'netflix', name: 'Netflix Inc.', x: 3, y: 8, z: -8, riskScore: 41, timePrediction: 'Low probability', economicImpact: 0.4, marketCap: 200, color: '#E50914' },
      { id: 'nvidia', name: 'NVIDIA Corp.', x: 0, y: -8, z: 8, riskScore: 35, timePrediction: 'Low probability', economicImpact: 0.6, marketCap: 600, color: '#76B900' }
    ];

    return companies;
  };

  const landscapeData = generateLandscapeData();

  const getRiskColor = (score) => {
    if (score >= 60) return '#dc2626';
    if (score >= 40) return '#f59e0b';
    return '#22c55e';
  };

  const getSize = (marketCap) => {
    return Math.max(12, Math.min(40, marketCap / 120));
  };

  const getHeight = (riskScore) => {
    return Math.max(15, Math.min(80, riskScore * 1.2));
  };

  const project3D = (point, rotation, zoom) => {
    const cosX = Math.cos(rotation.x);
    const sinX = Math.sin(rotation.x);
    const cosY = Math.cos(rotation.y);
    const sinY = Math.sin(rotation.y);
    const cosZ = Math.cos(rotation.z);
    const sinZ = Math.sin(rotation.z);

    // Rotate around X axis
    const y1 = point.y * cosX - point.z * sinX;
    const z1 = point.y * sinX + point.z * cosX;

    // Rotate around Y axis
    const x2 = point.x * cosY + z1 * sinY;
    const z2 = z1 * cosY - point.x * sinY;

    // Rotate around Z axis
    const x3 = x2 * cosZ - y1 * sinZ;
    const y3 = x2 * sinZ + y1 * cosZ;
    const z3 = z2; // Z coordinate remains unchanged during Z rotation

    // Apply zoom and center
    return {
      x: x3 * zoom + dimensions.width / 2,
      y: y3 * zoom + dimensions.height / 2,
      z: z3 * zoom
    };
  };

  const draw3DLandscape = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const { width, height } = dimensions;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.3;

    // Draw grid lines
    for (let i = 0; i <= width; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, height);
      ctx.stroke();
    }
    for (let i = 0; i <= height; i += 50) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(width, i);
      ctx.stroke();
    }

    ctx.globalAlpha = 1;

    // Sort companies by z-coordinate for proper layering
    const sortedCompanies = [...landscapeData].sort((a, b) => b.z - a.z);

    // Draw companies
    sortedCompanies.forEach(company => {
      const projected = project3D(company, rotation, zoom);
      
      // Calculate depth-based scaling for better perspective
      const depthScale = Math.max(0.3, Math.min(1.2, 1 + projected.z / 300));
      const scaledSize = getSize(company.marketCap) * depthScale * 0.8;
      const scaledHeight = getHeight(company.riskScore) * depthScale * 0.8;
      
      // Only draw if within canvas bounds
      if (projected.x < -scaledSize || projected.x > dimensions.width + scaledSize ||
          projected.y < -scaledHeight || projected.y > dimensions.height + scaledHeight) {
        return;
      }
      
      // Draw shadow with depth-based opacity
      ctx.fillStyle = `rgba(0, 0, 0, ${0.1 * depthScale})`;
      ctx.fillRect(
        projected.x - scaledSize / 2 + 3,
        projected.y - scaledHeight / 2 + 3,
        scaledSize,
        scaledHeight
      );

      // Draw company pillar with gradient
      const gradient = ctx.createLinearGradient(
        projected.x - scaledSize / 2,
        projected.y - scaledHeight,
        projected.x + scaledSize / 2,
        projected.y
      );
      
      gradient.addColorStop(0, getRiskColor(company.riskScore));
      gradient.addColorStop(0.5, getRiskColor(company.riskScore) + 'CC');
      gradient.addColorStop(1, getRiskColor(company.riskScore) + '80');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(
        projected.x - scaledSize / 2,
        projected.y - scaledHeight,
        scaledSize,
        scaledHeight
      );

      // Draw company name with depth-based font size
      const fontSize = Math.max(8, Math.min(14, 12 * depthScale));
      ctx.fillStyle = `rgba(31, 41, 55, ${Math.max(0.6, depthScale)})`;
      ctx.font = `bold ${fontSize}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(
        company.name,
        projected.x,
        projected.y + scaledHeight + 12
      );

      // Draw risk score with depth-based opacity
      ctx.fillStyle = `rgba(107, 114, 128, ${Math.max(0.5, depthScale)})`;
      ctx.font = `${Math.max(7, Math.min(10, 9 * depthScale))}px sans-serif`;
      ctx.fillText(
        `Risk: ${company.riskScore}`,
        projected.x,
        projected.y + scaledHeight + 24
      );
    });

    // Draw dimension labels
    if (selectedView === 'overview') {
      ctx.fillStyle = '#1f2937b';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Risk Score', dimensions.width / 2, 30);
      ctx.fillText('Time Prediction', dimensions.width / 2, dimensions.height - 30);
      ctx.fillText('Economic Impact', dimensions.width / 2, dimensions.height / 2);
    }
  };

  useEffect(() => {
    const animate = () => {
      setRotation(prev => ({
        x: prev.x + 0.01,
        y: prev.y + 0.005,
        z: prev.z + 0.02
      }));
      animationRef.current = requestAnimationFrame(animate);
    };

    if (selectedView === 'rotating') {
      animationRef.current = requestAnimationFrame(animate);
    }
  }, [selectedView]);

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
    draw3DLandscape();
  }, [rotation, zoom, dimensions, landscapeData, selectedView]);

  const handleReset = () => {
    setRotation({ x: 0, y: 0, z: 0 });
    setZoom(1);
  };

  const getLandscapeStats = () => {
    const avgRisk = landscapeData.reduce((sum, c) => sum + c.riskScore, 0) / landscapeData.length;
    const avgMarketCap = landscapeData.reduce((sum, c) => sum + c.marketCap, 0) / landscapeData.length;
    
    return {
      totalCompanies: landscapeData.length,
      avgRiskScore: avgRisk.toFixed(1),
      avgMarketCap: avgMarketCap.toFixed(0),
      highRiskCount: landscapeData.filter(c => c.riskScore >= 60).length,
      lowRiskCount: landscapeData.filter(c => c.riskScore < 30).length
    };
  };

  const stats = getLandscapeStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text flex items-center gap-2">
          <Grid3x3 className="w-5 h-5 text-primary-600" />
          3D Risk Landscape
        </h3>
        <div className="text-sm text-secondary-600">
          Multi-dimensional risk assessment visualization
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Grid3x3 className="w-4 h-4 text-primary-600" />
            <div className="kpi-label">Total Companies</div>
          </div>
          <div className="kpi-value text-2xl">{stats.totalCompanies}</div>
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
            <Target className="w-4 h-4 text-accent-600" />
            <div className="kpi-label">Avg Market Cap</div>
          </div>
          <div className="kpi-value text-2xl">${stats.avgMarketCap}B</div>
        </div>
        
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-danger-600" />
            <div className="kpi-label">High Risk</div>
          </div>
          <div className="kpi-value text-2xl">{stats.highRiskCount}</div>
        </div>
      </div>

      {/* Controls */}
      <div className="content-card">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-secondary-700">View Mode:</label>
            <select
              value={selectedView}
              onChange={(e) => setSelectedView(e.target.value)}
              className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
            >
              <option value="overview">Overview</option>
              <option value="rotating">Rotating View</option>
              <option value="risk">Risk Focus</option>
              <option value="market">Market Focus</option>
              <option value="time">Time Focus</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-secondary-700">Dimensions:</label>
            <select
              value={selectedDimensions.join(',')}
              onChange={(e) => setSelectedDimensions(e.target.value.split(','))}
              className="px-3 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 text-sm"
              multiple
            >
              <option value="riskScore">Risk Score</option>
              <option value="timePrediction">Time Prediction</option>
              <option value="economicImpact">Economic Impact</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleReset}
              className="btn-secondary"
            >
              <RotateCw className="w-4 h-4" />
              Reset View
            </button>
            
            <button
              onClick={() => {
                setZoom(prevZoom => Math.max(0.5, Math.min(3, prevZoom + 0.2)));
              }}
              className="btn-secondary"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => {
                setZoom(prevZoom => Math.max(0.5, Math.min(3, prevZoom - 0.2)));
              }}
              className="btn-secondary"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="btn-secondary"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3D Visualization */}
      <div className={`content-card ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
        <div className={`${isFullscreen ? 'h-full' : 'h-96'} relative bg-gradient-to-br from-secondary-50 to-white rounded-xl overflow-hidden`}>
          <canvas
            ref={canvasRef}
            width={dimensions.width}
            height={dimensions.height}
            className="w-full h-full"
          />
          
          {/* 3D Legend */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg border border-secondary-200">
            <h5 className="font-semibold text-sm text-secondary-900 mb-2">3D Landscape Legend</h5>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-danger-500 rounded-full"></div>
                <span className="text-secondary-700">High Risk (60+)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-warning-500 rounded-full"></div>
                <span className="text-secondary-700">Medium Risk (40-59)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-success-500 rounded-full"></div>
                <span className="text-secondary-700">Low Risk (&lt;40)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-secondary-700">Height = Risk Score × 1.5</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-secondary-700">Size = Market Cap ÷ 50</span>
              </div>
            </div>
          </div>
          
          {/* Company List */}
          <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg border border-secondary-200 max-h-48 overflow-y-auto">
            <h5 className="font-semibold text-sm text-secondary-900 mb-2">Company Heights</h5>
            <div className="space-y-1">
              {landscapeData
                .sort((a, b) => b.riskScore - a.riskScore)
                .map(company => (
                  <div key={company.id} className="flex items-center justify-between p-2 bg-secondary-50 rounded">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: company.color }}></div>
                      <span className="text-sm font-medium">{company.name}</span>
                    </div>
                    <div className="text-sm text-secondary-600">
                      Height: {getHeight(company.riskScore).toFixed(0)} | Risk: {company.riskScore}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">Risk Distribution Analysis</h4>
          <div className="space-y-4">
            <div>
              <h5 className="font-medium text-secondary-900 mb-2">Risk Level Distribution</h5>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary-600">Low Risk (&lt;30):</span>
                  <div className="flex items-center gap-2">
                    <div className="w-full bg-secondary-200 rounded-full h-2">
                      <div 
                        className="h-2 bg-success-500 rounded-full"
                        style={{ width: `${(stats.lowRiskCount / stats.totalCompanies) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{stats.lowRiskCount} companies</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary-600">Medium Risk (30-59):</span>
                  <div className="flex items-center gap-2">
                    <div className="w-full bg-secondary-200 rounded-full h-2">
                      <div 
                        className="h-2 bg-warning-500 rounded-full"
                        style={{ width: `${((stats.totalCompanies - stats.lowRiskCount - stats.highRiskCount) / stats.totalCompanies) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{stats.totalCompanies - stats.lowRiskCount - stats.highRiskCount} companies</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary-600">High Risk (60+):</span>
                  <div className="flex items-center gap-2">
                    <div className="w-full bg-secondary-200 rounded-full h-2">
                      <div 
                        className="h-2 bg-danger-500 rounded-full"
                        style={{ width: `${(stats.highRiskCount / stats.totalCompanies) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{stats.highRiskCount} companies</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h5 className="font-medium text-secondary-900 mb-2">Market Cap Correlation</h5>
            <div className="space-y-2 text-sm text-secondary-600">
              <p>• Larger market caps generally correlate with lower risk scores</p>
              <p>• Tech giants show varied risk profiles despite market dominance</p>
              <p>• Market capitalization doesn't guarantee low layoff risk</p>
              <p>• Risk factors are independent of company size</p>
            </div>
          </div>
        </div>

        <div className="content-card">
          <h4 className="font-semibold text-secondary-900 mb-4">3D Visualization Insights</h4>
          <div className="space-y-4">
            <div>
              <h5 className="font-medium text-secondary-900 mb-2">Spatial Analysis</h5>
              <div className="space-y-2 text-sm text-secondary-600">
                <p>• Companies cluster in different risk zones</p>
                <p>• Geographic proximity doesn't necessarily indicate risk correlation</p>
                <p>• Industry clusters show similar risk patterns</p>
                <p>• Height represents risk intensity, not company size</p>
              </div>
            </div>
            
            <div>
              <h5 className="font-medium text-secondary-900 mb-2">Multi-Dimensional Risk</h5>
              <div className="space-y-2 text-sm text-secondary-600">
                <p>• Risk scores combine multiple factors for comprehensive assessment</p>
                <p>• Time predictions consider historical trends and current conditions</p>
                <p>• Economic impact shows external risk exposure</p>
                <p> 3D visualization reveals complex risk relationships</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Controls Info */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-4">Interactive Controls</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Navigation</h5>
            <div className="space-y-2 text-sm text-secondary-600">
              <p>• Click and drag to rotate the landscape view</p>
              <p>• Use zoom controls to focus on specific areas</p>
              <p>• Reset view to return to default perspective</p>
              <p>• Fullscreen mode for detailed analysis</p>
            </div>
          </div>
          
          <div>
            <h5 className="font-medium text-secondary-900 mb-3">Dimension Selection</h5>
            <div className="space-y-2 text-sm text-secondary-600">
              <p>• Risk Score: Shows layoff probability intensity</p>
              <p>• Time Prediction: Timeline for potential events</p>
              <p>• Economic Impact: External risk exposure level</p>
              <p>• Combine dimensions for comprehensive view</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreeDRiskLandscapes;
