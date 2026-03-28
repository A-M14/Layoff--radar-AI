import React, { useState, useRef, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { GripVertical, Settings, Maximize2, Minimize2, X, Plus, TrendingUp, MapPin, Activity, BarChart3 } from 'lucide-react';

const InteractiveDashboard = ({ companyData }) => {
  const [widgets, setWidgets] = useState([
    { id: 'risk-score', type: 'kpi', title: 'Risk Score', size: 'small', position: 0, minimized: false },
    { id: 'risk-trend', type: 'chart', title: 'Risk Trend', size: 'medium', position: 1, minimized: false },
    { id: 'risk-factors', type: 'radar', title: 'Risk Factors', size: 'medium', position: 2, minimized: false },
    { id: 'sentiment', type: 'chart', title: 'Sentiment Analysis', size: 'medium', position: 3, minimized: false },
    { id: 'comparison', type: 'bar', title: 'Company Comparison', size: 'large', position: 4, minimized: false },
    { id: 'predictions', type: 'chart', title: 'Risk Predictions', size: 'medium', position: 5, minimized: false }
  ]);

  const [selectedTimeframe, setSelectedTimeframe] = useState('30days');
  const [isEditMode, setIsEditMode] = useState(false);

  // Mock data for charts
  const riskTrendData = [
    { date: 'Jan', score: 35, prediction: 38 },
    { date: 'Feb', score: 42, prediction: 45 },
    { date: 'Mar', score: 48, prediction: 52 },
    { date: 'Apr', score: 45, prediction: 48 },
    { date: 'May', score: 52, prediction: 55 },
    { date: 'Jun', score: 58, prediction: 62 }
  ];

  const riskFactorsData = [
    { subject: 'Financial', A: 65, B: 85, fullMark: 100 },
    { subject: 'Operational', A: 78, B: 70, fullMark: 100 },
    { subject: 'Market', A: 82, B: 75, fullMark: 100 },
    { subject: 'Reputation', A: 70, B: 80, fullMark: 100 },
    { subject: 'Regulatory', A: 55, B: 65, fullMark: 100 },
    { subject: 'Technology', A: 88, B: 82, fullMark: 100 }
  ];

  const sentimentData = [
    { date: 'Week 1', positive: 65, neutral: 25, negative: 10 },
    { date: 'Week 2', positive: 58, neutral: 30, negative: 12 },
    { date: 'Week 3', positive: 62, neutral: 28, negative: 10 },
    { date: 'Week 4', positive: 70, neutral: 22, negative: 8 }
  ];

  const comparisonData = [
    { company: 'Your Company', risk: 45, growth: 8.2 },
    { company: 'Competitor A', risk: 38, growth: 12.5 },
    { company: 'Competitor B', risk: 52, growth: 5.8 },
    { company: 'Industry Avg', risk: 42, growth: 7.5 }
  ];

  const predictionData = [
    { scenario: 'Best Case', probability: 20, risk: 25 },
    { scenario: 'Expected', probability: 60, risk: 45 },
    { scenario: 'Worst Case', probability: 20, risk: 75 }
  ];

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(widgets);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setWidgets(items.map((item, index) => ({ ...item, position: index })));
  };

  const toggleWidgetSize = (id) => {
    setWidgets(widgets.map(widget => 
      widget.id === id 
        ? { ...widget, size: widget.size === 'small' ? 'medium' : widget.size === 'medium' ? 'large' : 'small' }
        : widget
    ));
  };

  const toggleMinimize = (id) => {
    setWidgets(widgets.map(widget => 
      widget.id === id ? { ...widget, minimized: !widget.minimized } : widget
    ));
  };

  const removeWidget = (id) => {
    setWidgets(widgets.filter(widget => widget.id !== id));
  };

  const addWidget = () => {
    const newWidget = {
      id: `widget-${Date.now()}`,
      type: 'kpi',
      title: 'New Widget',
      size: 'medium',
      position: widgets.length,
      minimized: false
    };
    setWidgets([...widgets, newWidget]);
  };

  const renderWidget = (widget) => {
    const sizeClasses = {
      small: 'col-span-1 row-span-1',
      medium: 'col-span-2 row-span-2',
      large: 'col-span-3 row-span-2'
    };

    if (widget.minimized) {
      return (
        <div className={`${sizeClasses[widget.size]} bg-white border border-secondary-200 rounded-xl p-4 shadow-card`}>
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-secondary-900">{widget.title}</h4>
            <div className="flex items-center gap-2">
              {isEditMode && (
                <>
                  <button
                    onClick={() => toggleMinimize(widget.id)}
                    className="p-1 hover:bg-secondary-100 rounded"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => removeWidget(widget.id)}
                    className="p-1 hover:bg-red-100 rounded"
                  >
                    <X className="w-4 h-4 text-red-600" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className={`${sizeClasses[widget.size]} bg-white border border-secondary-200 rounded-xl p-6 shadow-card relative group`}>
        {/* Widget Header */}
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-secondary-900">{widget.title}</h4>
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {isEditMode && (
              <>
                <button
                  onClick={() => toggleWidgetSize(widget.id)}
                  className="p-1 hover:bg-secondary-100 rounded"
                >
                  {widget.size === 'large' ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => toggleMinimize(widget.id)}
                  className="p-1 hover:bg-secondary-100 rounded"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => removeWidget(widget.id)}
                  className="p-1 hover:bg-red-100 rounded"
                >
                  <X className="w-4 h-4 text-red-600" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Widget Content */}
        <div className="h-full">
          {widget.id === 'risk-score' && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="text-5xl font-bold text-primary-600">45</div>
                <div className="text-sm text-secondary-600 mt-2">Risk Score</div>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <TrendingUp className="w-4 h-4 text-danger-600" />
                  <span className="text-sm text-danger-600">+5.2%</span>
                </div>
              </div>
            </div>
          )}

          {widget.id === 'risk-trend' && (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={riskTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 12 }} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#0ea5e9" strokeWidth={2} />
                <Line type="monotone" dataKey="prediction" stroke="#d946ef" strokeWidth={2} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          )}

          {widget.id === 'risk-factors' && (
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={riskFactorsData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#6b7280', fontSize: 10 }} />
                <Radar name="Current" dataKey="A" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.6} />
                <Radar name="Previous" dataKey="B" stroke="#d946ef" fill="#d946ef" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          )}

          {widget.id === 'sentiment' && (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sentimentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 12 }} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="positive" stackId="1" stroke="#22c55e" fill="#22c55e" />
                <Area type="monotone" dataKey="neutral" stackId="1" stroke="#f59e0b" fill="#f59e0b" />
                <Area type="monotone" dataKey="negative" stackId="1" stroke="#ef4444" fill="#ef4444" />
              </AreaChart>
            </ResponsiveContainer>
          )}

          {widget.id === 'comparison' && (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="company" tick={{ fill: '#6b7280', fontSize: 12 }} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="risk" fill="#ef4444" />
                <Bar dataKey="growth" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          )}

          {widget.id === 'predictions' && (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={predictionData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="risk"
                  label={({ scenario, risk }) => `${scenario}: ${risk}`}
                >
                  <Cell fill="#22c55e" />
                  <Cell fill="#f59e0b" />
                  <Cell fill="#ef4444" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold gradient-text">Interactive Dashboard</h3>
        <div className="flex items-center gap-3">
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
          </select>
          <button
            onClick={() => setIsEditMode(!isEditMode)}
            className={`btn-secondary ${isEditMode ? 'bg-primary-100 text-primary-700' : ''}`}
          >
            <Settings className="w-4 h-4" />
            {isEditMode ? 'Done' : 'Edit'}
          </button>
          {isEditMode && (
            <button onClick={addWidget} className="btn-primary">
              <Plus className="w-4 h-4" />
              Add Widget
            </button>
          )}
        </div>
      </div>

      {/* Dashboard Grid */}
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="dashboard" direction="horizontal">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-[200px]"
            >
              {widgets.sort((a, b) => a.position - b.position).map((widget, index) => (
                <Draggable key={widget.id} draggableId={widget.id} index={index} isDragDisabled={!isEditMode}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`${snapshot.isDragging ? 'opacity-50' : ''} ${isEditMode ? 'cursor-move' : ''}`}
                    >
                      {isEditMode && (
                        <div className="absolute top-2 left-2 z-10">
                          <GripVertical className="w-4 h-4 text-secondary-400" />
                        </div>
                      )}
                      {renderWidget(widget)}
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      {/* Dashboard Info */}
      <div className="content-card">
        <h4 className="font-semibold text-secondary-900 mb-3">Dashboard Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="font-medium">Active Widgets:</span> {widgets.length}
          </div>
          <div>
            <span className="font-medium">Time Range:</span> {selectedTimeframe}
          </div>
          <div>
            <span className="font-medium">Edit Mode:</span> {isEditMode ? 'On' : 'Off'}
          </div>
        </div>
        <div className="mt-3 text-xs text-secondary-600">
          Drag widgets to rearrange • Click edit mode to customize • Resize widgets using the expand/collapse buttons
        </div>
      </div>
    </div>
  );
};

export default InteractiveDashboard;
