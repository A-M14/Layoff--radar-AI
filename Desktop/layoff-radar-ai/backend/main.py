"""
FastAPI Backend for Layoff Risk Intelligence Platform
"""

from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from typing import Dict, List, Optional
import uvicorn
import os
import sys

# Add the current directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from orchestrator import LayoffOrchestrator

# Initialize FastAPI app
app = FastAPI(
    title="Layoff Risk Intelligence API",
    description="API for layoff risk analysis and prediction",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize orchestrator
orchestrator = LayoffOrchestrator()

# Pydantic models for request/response
class CompanyAnalysisRequest(BaseModel):
    company_name: str
    ticker: str

class CompanyComparisonRequest(BaseModel):
    company1: Dict
    company2: Dict

class SimulationRequest(BaseModel):
    base_analysis: Dict
    stock_change: float = 0
    hiring_change: float = 0

class DashboardConfigRequest(BaseModel):
    widgets: List[Dict]
    layout: Dict

# API Routes
@app.get("/")
async def root():
    """Root endpoint - serves the React app"""
    return HTMLResponse(content=open("static/index.html").read(), status_code=200)

@app.post("/analyze")
async def analyze_company(request: CompanyAnalysisRequest):
    """Analyze a company's layoff risk"""
    try:
        result = orchestrator.analyze_company(request.company_name, request.ticker)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/compare")
async def compare_companies(request: CompanyComparisonRequest):
    """Compare layoff risk between two companies"""
    try:
        result = orchestrator.compare_companies(request.company1, request.company2)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/simulate")
async def run_simulation(request: SimulationRequest):
    """Run what-if simulation"""
    try:
        result = orchestrator.run_what_if_simulation(
            request.base_analysis, 
            request.stock_change, 
            request.hiring_change
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/audit-trail")
async def get_audit_trail(limit: int = 50):
    """Get audit trail entries"""
    try:
        result = orchestrator.get_audit_trail(limit)
        return {"audit_trail": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.delete("/audit-trail")
async def clear_audit_trail():
    """Clear audit trail"""
    try:
        orchestrator.clear_audit_trail()
        return {"message": "Audit trail cleared successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/session-stats")
async def get_session_stats():
    """Get current session statistics"""
    try:
        result = orchestrator.get_session_stats()
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Advanced Analytics Endpoints
@app.post("/analytics/industry-benchmarking")
async def get_industry_benchmarking(request: CompanyAnalysisRequest):
    """Get industry benchmarking data"""
    try:
        # Mock data for now - integrate with real data sources later
        return {
            "industry": "Technology",
            "avg_risk_score": 42,
            "companies": ["Apple", "Microsoft", "Google", "Amazon", "Meta"],
            "performance_metrics": {
                "risk_score": {"company": 45, "industry": 42, "benchmark": 35},
                "layoff_rate": {"company": 3.5, "industry": 2.8, "benchmark": 2.5},
                "growth_rate": {"company": 8.2, "industry": 7.5, "benchmark": 5.0},
                "market_cap": {"company": 950, "industry": 800, "benchmark": 600}
            },
            "radar_data": [
                {"subject": "Risk Score", "company": 45, "industry": 42, "fullMark": 100},
                {"subject": "Stability", "company": 75, "industry": 68, "fullMark": 100},
                {"subject": "Growth", "company": 82, "industry": 75, "fullMark": 100},
                {"subject": "Innovation", "company": 88, "industry": 75, "fullMark": 100},
                {"subject": "Market Position", "company": 92, "industry": 72, "fullMark": 100},
                {"subject": "Financial Health", "company": 79, "industry": 71, "fullMark": 100}
            ]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/analytics/historical-trends")
async def get_historical_trends(request: CompanyAnalysisRequest, time_range: str = "6months"):
    """Get historical trend analysis"""
    try:
        # Mock historical data
        months = {"3months": 3, "6months": 6, "1year": 12, "2years": 24}
        data = []
        import random
        from datetime import datetime, timedelta
        
        for i in range(months.get(time_range, 6)):
            date = datetime.now() - timedelta(days=i*30)
            data.append({
                "date": date.strftime("%Y-%m-%d"),
                "risk_score": 45 + random.random() * 20 - 10,
                "layoff_rate": 2.5 + random.random() * 2,
                "stock_performance": 100 + random.random() * 40 - 20,
                "hiring_trends": 100 - random.random() * 20
            })
        
        return {"historical_data": data[::-1]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/analytics/predictive-forecasting")
async def get_predictive_forecasting(request: CompanyAnalysisRequest, period: str = "3months"):
    """Get predictive forecasting"""
    try:
        return {
            "forecast_data": [
                {"date": "Jan", "risk_score": 45, "confidence": 85},
                {"date": "Feb", "risk_score": 48, "confidence": 82},
                {"date": "Mar", "risk_score": 52, "confidence": 78}
            ],
            "scenarios": [
                {"name": "Best Case", "risk_score": 25, "probability": 20},
                {"name": "Expected", "risk_score": 45, "probability": 60},
                {"name": "Worst Case", "risk_score": 75, "probability": 20}
            ]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Visualization Endpoints
@app.get("/visualizations/heatmap")
async def get_heatmap_data():
    """Get heat map data"""
    try:
        return {
            "locations": [
                {"city": "San Francisco", "state": "CA", "risk_score": 68, "companies": 145},
                {"city": "New York", "state": "NY", "risk_score": 45, "companies": 89},
                {"city": "Austin", "state": "TX", "risk_score": 52, "companies": 67},
                {"city": "Seattle", "state": "WA", "risk_score": 58, "companies": 78}
            ]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/visualizations/time-series")
async def get_time_series_data(request: dict):
    """Get time series data for multiple companies"""
    try:
        return {"companies": request.get("companies", []), "data": []}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/visualizations/risk-scenarios")
async def get_risk_scenarios(request: dict):
    """Get risk scenario data"""
    try:
        return {
            "scenarios": [
                {"name": "Best Case", "risk_score": 25, "probability": 20},
                {"name": "Expected", "risk_score": 45, "probability": 60},
                {"name": "Worst Case", "risk_score": 75, "probability": 20}
            ]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/visualizations/candlestick")
async def get_candlestick_data(request: dict):
    """Get candlestick chart data"""
    try:
        return {"companies": request.get("companies", []), "data": []}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/visualizations/network-graph")
async def get_network_graph_data():
    """Get network graph data"""
    try:
        return {
            "nodes": [
                {"id": "apple", "name": "Apple Inc.", "risk_score": 45},
                {"id": "microsoft", "name": "Microsoft Corp.", "risk_score": 38}
            ],
            "links": [
                {"source": "apple", "target": "microsoft", "type": "competition", "strength": 0.8}
            ]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/visualizations/sankey")
async def get_sankey_diagram_data(factors: str = "all"):
    """Get sankey diagram data"""
    try:
        return {
            "nodes": [
                {"id": "economic", "name": "Economic Factors", "color": "#ef4444"},
                {"id": "market", "name": "Market Conditions", "color": "#f59e0b"}
            ],
            "links": [
                {"source": "economic", "target": "market", "value": 30}
            ]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/visualizations/3d-landscape")
async def get_3d_landscape_data(view: str = "overview"):
    """Get 3D landscape data"""
    try:
        return {
            "companies": [
                {"id": "apple", "name": "Apple Inc.", "x": 0, "y": 0, "z": 0, "risk_score": 45}
            ]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Dashboard endpoints
@app.post("/dashboard/config")
async def save_dashboard_config(request: DashboardConfigRequest):
    """Save dashboard configuration"""
    try:
        # In a real implementation, save to database
        return {"message": "Dashboard config saved successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/dashboard/config")
async def load_dashboard_config():
    """Load dashboard configuration"""
    try:
        # In a real implementation, load from database
        return {"widgets": [], "layout": {}}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Health check endpoint
@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "layoff-risk-api"}

if __name__ == "__main__":
    # Create static directory if it doesn't exist
    static_dir = "static"
    if not os.path.exists(static_dir):
        os.makedirs(static_dir)
    
    # Mount static files
    app.mount("/static", StaticFiles(directory=static_dir), name="static")
    
    # Run the server
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
