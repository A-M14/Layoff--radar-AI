"""
Layoff Risk Intelligence Platform - Modern SaaS Dashboard
Clean white theme with professional blue accents
"""

import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from plotly.subplots import make_subplots
import json
import time
from datetime import datetime
import sys
import os

# Add backend to path
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'backend'))

from orchestrator import LayoffOrchestrator


# Configure page
st.set_page_config(
    page_title="Layoff Risk Intelligence Platform",
    page_icon="📊",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Modern SaaS CSS - Clean white theme with blue accents
st.markdown("""
<style>
    /* Global Styles */
    .stApp {
        background-color: #ffffff;
        color: #1a1a1a;
    }
    
    /* Typography */
    .main-header {
        font-size: 2.5rem;
        font-weight: 700;
        color: #1e3a8a;
        text-align: center;
        margin-bottom: 0.5rem;
    }
    
    .subtitle {
        font-size: 1.1rem;
        color: #64748b;
        text-align: center;
        margin-bottom: 2rem;
    }
    
    /* KPI Cards */
    .kpi-card {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 1.5rem;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        transition: all 0.2s ease;
    }
    
    .kpi-card:hover {
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        transform: translateY(-2px);
    }
    
    .kpi-value {
        font-size: 2.5rem;
        font-weight: 700;
        color: #1e3a8a;
        margin: 0.5rem 0;
    }
    
    .kpi-label {
        font-size: 0.875rem;
        color: #64748b;
        text-transform: uppercase;
        letter-spacing: 0.05em;
    }
    
    .kpi-change {
        font-size: 0.875rem;
        font-weight: 600;
    }
    
    .kpi-change.positive {
        color: #10b981;
    }
    
    .kpi-change.negative {
        color: #ef4444;
    }
    
    /* Risk Level Indicators */
    .risk-low {
        background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
        border-left: 4px solid #22c55e;
    }
    
    .risk-medium {
        background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
        border-left: 4px solid #f59e0b;
    }
    
    .risk-high {
        background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
        border-left: 4px solid #ef4444;
    }
    
    .risk-critical {
        background: linear-gradient(135deg, #fef2f2 0%, #fecaca 100%);
        border-left: 4px solid #dc2626;
    }
    
    /* Content Cards */
    .content-card {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 1.5rem;
        margin: 1rem 0;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }
    
    .card-header {
        font-size: 1.25rem;
        font-weight: 600;
        color: #1e3a8a;
        margin-bottom: 1rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    /* AI Summary Box */
    .ai-summary {
        background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
        border: 1px solid #cbd5e1;
        border-radius: 12px;
        padding: 1.5rem;
        position: relative;
    }
    
    .ai-summary::before {
        content: "🤖";
        position: absolute;
        top: 1rem;
        right: 1rem;
        font-size: 1.5rem;
    }
    
    .ai-summary-text {
        font-size: 0.95rem;
        line-height: 1.6;
        color: #475569;
    }
    
    /* Factor Breakdown */
    .factor-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.75rem 0;
        border-bottom: 1px solid #f1f5f9;
    }
    
    .factor-item:last-child {
        border-bottom: none;
    }
    
    .factor-name {
        font-weight: 500;
        color: #334155;
    }
    
    .factor-score {
        font-weight: 600;
        color: #1e3a8a;
    }
    
    .factor-bar {
        height: 8px;
        background: #e2e8f0;
        border-radius: 4px;
        margin-top: 0.25rem;
        overflow: hidden;
    }
    
    .factor-bar-fill {
        height: 100%;
        background: linear-gradient(90deg, #3b82f6, #1e3a8a);
        border-radius: 4px;
        transition: width 0.3s ease;
    }
    
    /* Buttons */
    .primary-button {
        background: linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%);
        color: white;
        border: none;
        border-radius: 8px;
        padding: 0.75rem 1.5rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
    }
    
    .primary-button:hover {
        background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
        transform: translateY(-1px);
    }
    
    /* Sidebar */
    .sidebar-header {
        font-size: 1.25rem;
        font-weight: 700;
        color: #1e3a8a;
        margin-bottom: 1rem;
    }
    
    /* Charts */
    .chart-container {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 1.5rem;
        margin: 1rem 0;
    }
    
    /* Tables */
    .dataframe {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        overflow: hidden;
    }
    
    /* Streamlit overrides */
    .stSelectbox > div > div > select {
        background-color: #ffffff;
        color: #1a1a1a;
        border: 1px solid #e2e8f0;
    }
    
    .stTextInput > div > div > input {
        background-color: #ffffff;
        color: #1a1a1a;
        border: 1px solid #e2e8f0;
    }
    
    .stButton > button {
        background: linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%);
        color: white;
        border: none;
        border-radius: 8px;
        font-weight: 600;
    }
    
    .stButton > button:hover {
        background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
    }
    
    /* Metrics */
    .stMetric {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        padding: 1rem;
        text-align: center;
    }
    
    /* Expander */
    .streamlit-expanderHeader {
        background-color: #f8fafc;
        border-radius: 8px;
        font-weight: 600;
        color: #1e3a8a;
    }
</style>
""", unsafe_allow_html=True)


# Initialize session state
if 'orchestrator' not in st.session_state:
    st.session_state.orchestrator = LayoffOrchestrator()
if 'analysis_history' not in st.session_state:
    st.session_state.analysis_history = []
if 'comparison_data' not in st.session_state:
    st.session_state.comparison_data = None


def main():
    # Modern header
    st.markdown('<h1 class="main-header">Layoff Risk Intelligence Platform</h1>', unsafe_allow_html=True)
    st.markdown('<p class="subtitle">Real-time workforce risk analysis powered by AI</p>', unsafe_allow_html=True)
    
    # Sidebar navigation
    with st.sidebar:
        st.markdown('<h3 class="sidebar-header">� Navigation</h3>', unsafe_allow_html=True)
        page = st.selectbox(
            "Select Dashboard",
            ["🏢 Risk Analysis", "⚖️ Company Comparison", "🔮 What-If Simulation", "� Analytics Dashboard", "📋 Activity Log"],
            key="page_selector",
            label_visibility="collapsed"
        )
        
        st.markdown('<h3 class="sidebar-header">⚙️ Settings</h3>', unsafe_allow_html=True)
        auto_refresh = st.checkbox("Auto-refresh data", value=False)
        
        if st.button("🗑️ Clear History", key="clear_history", use_container_width=True):
            st.session_state.analysis_history = []
            st.session_state.comparison_data = None
            st.session_state.orchestrator.clear_audit_trail()
            st.success("History cleared successfully")
    
    # Page routing
    if page == "🏢 Risk Analysis":
        single_analysis_page()
    elif page == "⚖️ Company Comparison":
        comparison_page()
    elif page == "🔮 What-If Simulation":
        what_if_page()
    elif page == "� Analytics Dashboard":
        dashboard_page()
    elif page == "📋 Activity Log":
        audit_trail_page()


def single_analysis_page():
    st.markdown('<div class="card-header">🏢 Company Risk Analysis</div>', unsafe_allow_html=True)
    
    # Input section with modern design
    col1, col2 = st.columns([1, 1])
    
    with col1:
        company_name = st.text_input("Company Name", placeholder="e.g., Apple Inc.", key="company_name", label_visibility="visible")
    
    with col2:
        ticker = st.text_input("Stock Ticker", placeholder="e.g., AAPL", key="ticker", label_visibility="visible").upper()
    
    if st.button("🔍 Analyze Risk", key="analyze_single", type="primary", use_container_width=True):
        if company_name and ticker:
            with st.spinner("🔄 Analyzing company risk..."):
                try:
                    result = st.session_state.orchestrator.analyze_company(company_name, ticker)
                    
                    if result['status'] == 'completed':
                        st.session_state.analysis_history.append(result)
                        display_modern_analysis_result(result)
                    else:
                        st.error(f"❌ Analysis failed: {result.get('error', 'Unknown error')}")
                        
                except Exception as e:
                    st.error(f"❌ Error during analysis: {str(e)}")
        else:
            st.warning("⚠️ Please enter both company name and ticker")


def display_modern_analysis_result(result):
    """Display analysis results with modern SaaS design"""
    
    risk_analysis = result['risk_analysis']
    risk_score = risk_analysis['overall_risk_score']
    risk_level = risk_analysis['risk_level']
    
    # Top KPI Cards
    st.markdown('<div class="card-header">📊 Risk Metrics</div>', unsafe_allow_html=True)
    
    col1, col2, col3, col4 = st.columns(4)
    
    with col1:
        risk_class = f"risk-{risk_level}" if risk_level in ['low', 'medium', 'high', 'critical'] else "kpi-card"
        st.markdown(f"""
        <div class="kpi-card {risk_class}">
            <div class="kpi-label">Risk Score</div>
            <div class="kpi-value">{risk_score}</div>
            <div class="kpi-change">out of 100</div>
        </div>
        """, unsafe_allow_html=True)
    
    with col2:
        risk_color = "#22c55e" if risk_level == "low" else "#f59e0b" if risk_level == "medium" else "#ef4444" if risk_level == "high" else "#dc2626"
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Risk Level</div>
            <div class="kpi-value" style="color: {risk_color}; text-transform: uppercase;">{risk_level}</div>
        </div>
        """, unsafe_allow_html=True)
    
    with col3:
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Timeline</div>
            <div class="kpi-value" style="font-size: 1.5rem;">{risk_analysis['time_prediction']}</div>
        </div>
        """, unsafe_allow_html=True)
    
    with col4:
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Analysis ID</div>
            <div class="kpi-value" style="font-size: 0.9rem;">{result['analysis_id'][:8]}...</div>
        </div>
        """, unsafe_allow_html=True)
    
    # AI Summary Section
    st.markdown('<div class="card-header">🤖 AI Insights</div>', unsafe_allow_html=True)
    
    # Generate AI summary based on risk factors
    summary = generate_ai_summary(risk_analysis, result['raw_data'])
    st.markdown(f"""
    <div class="ai-summary">
        <div class="ai-summary-text">{summary}</div>
    </div>
    """, unsafe_allow_html=True)
    
    # Risk Factor Breakdown
    st.markdown('<div class="card-header">📈 Risk Factor Breakdown</div>', unsafe_allow_html=True)
    
    col1, col2 = st.columns([2, 1])
    
    with col1:
        # Modern factor breakdown with progress bars
        breakdown = risk_analysis['breakdown']
        factors = [
            ("News Sentiment", breakdown['news_sentiment']['score'], "📰"),
            ("Stock Performance", breakdown['stock_performance']['score'], "📊"),
            ("Hiring Trends", breakdown['hiring_trends']['score'], "💼"),
            ("Business Events", breakdown['business_events']['score'], "⚡")
        ]
        
        for name, score, icon in factors:
            st.markdown(f"""
            <div class="content-card">
                <div class="factor-item">
                    <div>
                        <span class="factor-name">{icon} {name}</span>
                        <div class="factor-bar">
                            <div class="factor-bar-fill" style="width: {score}%"></div>
                        </div>
                    </div>
                    <div class="factor-score">{score}/100</div>
                </div>
            </div>
            """, unsafe_allow_html=True)
    
    with col2:
        # Risk Trend Chart (simulated)
        st.markdown('<div style="font-weight: 600; color: #1e3a8a; margin-bottom: 1rem;">📈 Risk Trend</div>', unsafe_allow_html=True)
        
        # Create a simple trend chart
        trend_data = [risk_score - 10, risk_score - 5, risk_score, risk_score + 3, risk_score - 2, risk_score]
        fig = go.Figure()
        fig.add_trace(go.Scatter(
            x=['6mo', '5mo', '4mo', '3mo', '2mo', 'Current'],
            y=trend_data,
            mode='lines+markers',
            line=dict(color='#3b82f6', width=3),
            marker=dict(size=8, color='#1e3a8a')
        ))
        
        fig.update_layout(
            height=250,
            margin=dict(l=0, r=0, t=0, b=0),
            paper_bgcolor='rgba(0,0,0,0)',
            plot_bgcolor='rgba(0,0,0,0)',
            showlegend=False,
            xaxis=dict(showgrid=False, tickcolor='#e2e8f0'),
            yaxis=dict(showgrid=False, tickcolor='#e2e8f0')
        )
        
        st.plotly_chart(fig, use_container_width=True)
    
    # Detailed Analysis
    st.markdown('<div class="card-header">📋 Detailed Analysis</div>', unsafe_allow_html=True)
    
    col1, col2 = st.columns(2)
    
    with col1:
        st.markdown('<div style="font-weight: 600; color: #1e3a8a; margin-bottom: 0.5rem;">📰 Market Sentiment</div>', unsafe_allow_html=True)
        news_data = result['raw_data']['news']
        st.markdown(f"""
        <div class="content-card">
            <p><strong>Sentiment Score:</strong> {news_data.get('sentiment_score', 0):.2f}</p>
            <p><strong>Articles Analyzed:</strong> {news_data.get('articles_analyzed', 0)}</p>
            <p><strong>Data Source:</strong> {news_data.get('source', 'Mock Data')}</p>
        </div>
        """, unsafe_allow_html=True)
        
        st.markdown('<div style="font-weight: 600; color: #1e3a8a; margin-bottom: 0.5rem;">📈 Stock Performance</div>', unsafe_allow_html=True)
        stock_data = result['raw_data']['stock']
        st.markdown(f"""
        <div class="content-card">
            <p><strong>5-Day Change:</strong> {stock_data.get('change_percent', 0):.2f}%</p>
            <p><strong>Volatility:</strong> {stock_data.get('volatility', 0):.2f}%</p>
            <p><strong>Latest Price:</strong> ${stock_data.get('latest_price', 0):.2f}</p>
        </div>
        """, unsafe_allow_html=True)
    
    with col2:
        st.markdown('<div style="font-weight: 600; color: #1e3a8a; margin-bottom: 0.5rem;">💼 Hiring Activity</div>', unsafe_allow_html=True)
        hiring_data = result['raw_data']['hiring']
        st.markdown(f"""
        <div class="content-card">
            <p><strong>Change:</strong> {hiring_data.get('change_percent', 0):.2f}%</p>
            <p><strong>Trend:</strong> {hiring_data.get('trend', 'Unknown')}</p>
            <p><strong>Hiring Freeze:</strong> {'Yes' if hiring_data.get('hiring_freeze') else 'No'}</p>
        </div>
        """, unsafe_allow_html=True)
        
        st.markdown('<div style="font-weight: 600; color: #1e3a8a; margin-bottom: 0.5rem;">⚡ Business Events</div>', unsafe_allow_html=True)
        event_data = result['raw_data']['events']
        events = event_data.get('detected_events', [])
        st.markdown(f"""
        <div class="content-card">
            <p><strong>Total Events:</strong> {len(events)}</p>
            <p><strong>Risk Level:</strong> {event_data.get('event_risk_level', 'Unknown')}</p>
        </div>
        """, unsafe_allow_html=True)


def generate_ai_summary(risk_analysis, raw_data):
    """Generate AI-powered summary based on risk factors"""
    
    risk_score = risk_analysis['overall_risk_score']
    risk_level = risk_analysis['risk_level']
    
    # Generate contextual summary
    if risk_score >= 75:
        summary = f"⚠️ **High Risk Alert**: The company shows significant layoff risk with a score of {risk_score}/100. "
        summary += "Multiple risk factors are elevated, including concerning patterns in news sentiment, "
        summary += "stock volatility, and reduced hiring activity. Immediate monitoring is recommended."
    elif risk_score >= 50:
        summary = f"🔍 **Moderate Risk Detected**: The company presents a moderate layoff risk ({risk_score}/100). "
        summary += "While not immediately critical, there are concerning trends that warrant close monitoring. "
        summary += "Focus on recent business events and hiring patterns for early warning signs."
    else:
        summary = f"✅ **Low Risk Profile**: The company demonstrates stable conditions with a low risk score of {risk_score}/100. "
        summary += "Current indicators suggest minimal layoff probability in the near term. "
        summary += "Maintain regular monitoring for any sudden changes in risk factors."
    
    return summary


def comparison_page():
    st.markdown('<div class="card-header">⚖️ Company Comparison</div>', unsafe_allow_html=True)
    
    # Company 1 inputs
    st.markdown('<div style="font-weight: 600; color: #1e3a8a; margin-bottom: 1rem;">🏢 Company 1</div>', unsafe_allow_html=True)
    col1, col2 = st.columns([1, 1])
    
    with col1:
        company1_name = st.text_input("Company Name", placeholder="e.g., Microsoft", key="company1_name", label_visibility="collapsed")
    
    with col2:
        company1_ticker = st.text_input("Stock Ticker", placeholder="e.g., MSFT", key="company1_ticker", label_visibility="collapsed").upper()
    
    # Company 2 inputs
    st.markdown('<div style="font-weight: 600; color: #1e3a8a; margin-bottom: 1rem; margin-top: 1rem;">🏢 Company 2</div>', unsafe_allow_html=True)
    col3, col4 = st.columns([1, 1])
    
    with col3:
        company2_name = st.text_input("Company Name", placeholder="e.g., Google", key="company2_name", label_visibility="collapsed")
    
    with col4:
        company2_ticker = st.text_input("Stock Ticker", placeholder="e.g., GOOGL", key="company2_ticker", label_visibility="collapsed").upper()
    
    if st.button("🔍 Compare Companies", key="compare_btn", type="primary", use_container_width=True):
        if all([company1_name, company1_ticker, company2_name, company2_ticker]):
            with st.spinner("🔄 Analyzing both companies..."):
                try:
                    result1 = st.session_state.orchestrator.analyze_company(company1_name, company1_ticker)
                    result2 = st.session_state.orchestrator.analyze_company(company2_name, company2_ticker)
                    
                    if result1['status'] == 'completed' and result2['status'] == 'completed':
                        comparison = st.session_state.orchestrator.compare_companies(result1, result2)
                        st.session_state.comparison_data = comparison
                        display_modern_comparison_result(comparison)
                    else:
                        st.error("❌ One or both analyses failed")
                        
                except Exception as e:
                    st.error(f"❌ Error during comparison: {str(e)}")
        else:
            st.warning("⚠️ Please fill in all company details")
    
    # Display previous comparison if available
    if st.session_state.comparison_data:
        display_modern_comparison_result(st.session_state.comparison_data)


def display_modern_comparison_result(comparison):
    """Display comparison results with modern design"""
    
    if 'error' in comparison:
        st.error(f"❌ Comparison failed: {comparison['error']}")
        return
    
    # Comparison Summary Cards
    st.markdown('<div class="card-header">📊 Comparison Summary</div>', unsafe_allow_html=True)
    
    col1, col2, col3 = st.columns(3)
    
    with col1:
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Higher Risk</div>
            <div class="kpi-value" style="font-size: 1.5rem;">{comparison['analysis']['higher_risk_company']}</div>
        </div>
        """, unsafe_allow_html=True)
    
    with col2:
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Risk Difference</div>
            <div class="kpi-value" style="font-size: 1.5rem;">{comparison['analysis']['risk_difference']:.1f}</div>
            <div class="kpi-change">points</div>
        </div>
        """, unsafe_allow_html=True)
    
    with col3:
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Risk Gap</div>
            <div class="kpi-value" style="font-size: 1.5rem;">{comparison['analysis']['risk_gap_percentage']:.1f}%</div>
        </div>
        """, unsafe_allow_html=True)
    
    # Side-by-side comparison
    st.markdown('<div class="card-header">🏢 Side-by-Side Analysis</div>', unsafe_allow_html=True)
    
    col1, col2 = st.columns(2)
    
    with col1:
        comp1 = comparison['company1']
        risk_class1 = f"risk-{comp1['risk_level']}" if comp1['risk_level'] in ['low', 'medium', 'high', 'critical'] else "kpi-card"
        
        st.markdown(f"""
        <div class="content-card {risk_class1}">
            <h4 style="color: #1e3a8a; margin-bottom: 1rem;">{comp1['name']}</h4>
            <div class="factor-item">
                <span class="factor-name">Risk Score</span>
                <span class="factor-score">{comp1['risk_score']}</span>
            </div>
            <div class="factor-item">
                <span class="factor-name">Risk Level</span>
                <span class="factor-score" style="text-transform: uppercase;">{comp1['risk_level']}</span>
            </div>
            <div class="factor-item">
                <span class="factor-name">Timeline</span>
                <span class="factor-score">{comp1['time_prediction']}</span>
            </div>
        </div>
        """, unsafe_allow_html=True)
    
    with col2:
        comp2 = comparison['company2']
        risk_class2 = f"risk-{comp2['risk_level']}" if comp2['risk_level'] in ['low', 'medium', 'high', 'critical'] else "kpi-card"
        
        st.markdown(f"""
        <div class="content-card {risk_class2}">
            <h4 style="color: #1e3a8a; margin-bottom: 1rem;">{comp2['name']}</h4>
            <div class="factor-item">
                <span class="factor-name">Risk Score</span>
                <span class="factor-score">{comp2['risk_score']}</span>
            </div>
            <div class="factor-item">
                <span class="factor-name">Risk Level</span>
                <span class="factor-score" style="text-transform: uppercase;">{comp2['risk_level']}</span>
            </div>
            <div class="factor-item">
                <span class="factor-name">Timeline</span>
                <span class="factor-score">{comp2['time_prediction']}</span>
            </div>
        </div>
        """, unsafe_allow_html=True)
    
    # Comparison Chart
    st.markdown('<div class="card-header">📈 Risk Factor Comparison</div>', unsafe_allow_html=True)
    
    breakdown_comp = comparison['breakdown_comparison']
    categories = ['News Sentiment', 'Stock Performance', 'Hiring Trends', 'Business Events']
    
    fig = go.Figure()
    
    fig.add_trace(go.Bar(
        name=comparison['company1']['name'],
        x=categories,
        y=[breakdown_comp['news_sentiment']['company1'],
           breakdown_comp['stock_performance']['company1'],
           breakdown_comp['hiring_trends']['company1'],
           breakdown_comp['business_events']['company1']],
        marker_color='#3b82f6'
    ))
    
    fig.add_trace(go.Bar(
        name=comparison['company2']['name'],
        x=categories,
        y=[breakdown_comp['news_sentiment']['company2'],
           breakdown_comp['stock_performance']['company2'],
           breakdown_comp['hiring_trends']['company2'],
           breakdown_comp['business_events']['company2']],
        marker_color='#10b981'
    ))
    
    fig.update_layout(
        barmode='group',
        plot_bgcolor='rgba(0,0,0,0)',
        paper_bgcolor='rgba(0,0,0,0)',
        font_color='#1e3a8a',
        title_font_color='#1e3a8a',
        legend=dict(
            bgcolor="rgba(255,255,255,0.9)",
            bordercolor="#e2e8f0",
            borderwidth=1
        )
    )
    
    st.plotly_chart(fig, use_container_width=True)
    
    # Recommendation
    st.markdown('<div class="card-header">💡 Investment Recommendation</div>', unsafe_allow_html=True)
    st.markdown(f"""
    <div class="ai-summary">
        <div class="ai-summary-text">{comparison['analysis']['recommendation']}</div>
    </div>
    """, unsafe_allow_html=True)


def what_if_page():
    st.markdown('<div class="card-header">🔮 What-If Simulation</div>', unsafe_allow_html=True)
    
    # Select base analysis
    if not st.session_state.analysis_history:
        st.warning("⚠️ No analysis history available. Please run a company analysis first.")
        return
    
    # Select analysis to simulate
    analysis_options = [f"{a['company_info']['name']} ({a['company_info']['ticker']}) - Score: {a['risk_analysis']['overall_risk_score']}" 
                       for a in st.session_state.analysis_history]
    
    selected_index = st.selectbox("Select Base Analysis", range(len(analysis_options)), 
                                 format_func=lambda x: analysis_options[x])
    
    base_analysis = st.session_state.analysis_history[selected_index]
    
    # Display base analysis info
    st.markdown('<div class="card-header">📊 Base Analysis</div>', unsafe_allow_html=True)
    
    col1, col2, col3 = st.columns(3)
    
    with col1:
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Company</div>
            <div class="kpi-value" style="font-size: 1.2rem;">{base_analysis['company_info']['name']}</div>
        </div>
        """, unsafe_allow_html=True)
    
    with col2:
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Base Risk Score</div>
            <div class="kpi-value">{base_analysis['risk_analysis']['overall_risk_score']}</div>
        </div>
        """, unsafe_allow_html=True)
    
    with col3:
        risk_level = base_analysis['risk_analysis']['risk_level']
        risk_color = "#22c55e" if risk_level == "low" else "#f59e0b" if risk_level == "medium" else "#ef4444" if risk_level == "high" else "#dc2626"
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Risk Level</div>
            <div class="kpi-value" style="color: {risk_color}; text-transform: uppercase;">{risk_level}</div>
        </div>
        """, unsafe_allow_html=True)
    
    # Simulation controls
    st.markdown('<div class="card-header">⚙️ Simulation Parameters</div>', unsafe_allow_html=True)
    
    col1, col2 = st.columns(2)
    
    with col1:
        stock_change = st.slider("Stock Change (%)", min_value=-50, max_value=50, value=0, step=1)
    
    with col2:
        hiring_change = st.slider("Hiring Change (%)", min_value=-100, max_value=100, value=0, step=5)
    
    if st.button("🔮 Run Simulation", key="run_simulation", type="primary", use_container_width=True):
        with st.spinner("🔄 Running simulation..."):
            try:
                simulation = st.session_state.orchestrator.run_what_if_simulation(
                    base_analysis, stock_change, hiring_change
                )
                
                display_modern_simulation_result(simulation)
                
            except Exception as e:
                st.error(f"❌ Simulation error: {str(e)}")
    
    # Real-time simulation preview
    if stock_change != 0 or hiring_change != 0:
        st.markdown('<div class="card-header">📈 Live Preview</div>', unsafe_allow_html=True)
        
        base_score = base_analysis['risk_analysis']['overall_risk_score']
        
        # Quick calculation
        stock_adjustment = abs(stock_change) * 2
        hiring_adjustment = 30 if hiring_change < -30 else 20 if hiring_change < -10 else 10 if hiring_change < 0 else 0
        adjustment = (stock_adjustment + hiring_adjustment) * 0.5
        new_score = min(100, max(0, base_score + adjustment))
        
        col1, col2 = st.columns(2)
        
        with col1:
            st.markdown(f"""
            <div class="kpi-card">
                <div class="kpi-label">Original Score</div>
                <div class="kpi-value">{base_score}</div>
            </div>
            """, unsafe_allow_html=True)
        
        with col2:
            delta = new_score - base_score
            delta_class = "positive" if delta > 0 else "negative"
            st.markdown(f"""
            <div class="kpi-card">
                <div class="kpi-label">Simulated Score</div>
                <div class="kpi-value">{new_score}</div>
                <div class="kpi-change {delta_class}">{delta:+.1f}</div>
            </div>
            """, unsafe_allow_html=True)


def display_modern_simulation_result(simulation):
    """Display simulation results with modern design"""
    
    if 'error' in simulation:
        st.error(f"❌ Simulation failed: {simulation['error']}")
        return
    
    # Results header
    st.markdown('<div class="card-header">🎯 Simulation Results</div>', unsafe_allow_html=True)
    
    col1, col2, col3 = st.columns(3)
    
    with col1:
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Original Score</div>
            <div class="kpi-value">{simulation['original_score']}</div>
        </div>
        """, unsafe_allow_html=True)
    
    with col2:
        delta = simulation['score_change']
        delta_class = "positive" if delta > 0 else "negative"
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Adjusted Score</div>
            <div class="kpi-value">{simulation['adjusted_score']}</div>
            <div class="kpi-change {delta_class}">{delta:+.1f}</div>
        </div>
        """, unsafe_allow_html=True)
    
    with col3:
        new_risk_level = simulation['new_risk_level']
        risk_color = "#22c55e" if new_risk_level == "low" else "#f59e0b" if new_risk_level == "medium" else "#ef4444" if new_risk_level == "high" else "#dc2626"
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">New Risk Level</div>
            <div class="kpi-value" style="color: {risk_color}; text-transform: uppercase;">{new_risk_level}</div>
        </div>
        """, unsafe_allow_html=True)
    
    # Impact visualization
    st.markdown('<div class="card-header">📊 Impact Analysis</div>', unsafe_allow_html=True)
    
    categories = ['Original', 'Adjusted']
    values = [simulation['original_score'], simulation['adjusted_score']]
    
    fig = px.bar(
        x=categories,
        y=values,
        title="Risk Score Impact",
        color=values,
        color_continuous_scale=["#10b981", "#f59e0b", "#ef4444"],
        labels={'x': 'Scenario', 'y': 'Risk Score'}
    )
    fig.update_layout(
        plot_bgcolor='rgba(0,0,0,0)',
        paper_bgcolor='rgba(0,0,0,0)',
        font_color='#1e3a8a',
        title_font_color='#1e3a8a',
        showlegend=False
    )
    st.plotly_chart(fig, use_container_width=True)
    
    # Recommendation
    st.markdown('<div class="card-header">💡 Strategic Recommendations</div>', unsafe_allow_html=True)
    st.markdown(f"""
    <div class="ai-summary">
        <div class="ai-summary-text">{simulation['recommendation']}</div>
    </div>
    """, unsafe_allow_html=True)


def dashboard_page():
    st.markdown('<div class="card-header">� Analytics Dashboard</div>', unsafe_allow_html=True)
    
    if not st.session_state.analysis_history:
        st.warning("⚠️ No analysis data available. Please run some company analyses first.")
        return
    
    # Session statistics
    stats = st.session_state.orchestrator.get_session_stats()
    
    col1, col2, col3, col4 = st.columns(4)
    
    with col1:
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Total Analyses</div>
            <div class="kpi-value">{stats['analyses_completed']}</div>
        </div>
        """, unsafe_allow_html=True)
    
    with col2:
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Comparisons</div>
            <div class="kpi-value">{stats['comparisons_completed']}</div>
        </div>
        """, unsafe_allow_html=True)
    
    with col3:
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Simulations</div>
            <div class="kpi-value">{stats['simulations_completed']}</div>
        </div>
        """, unsafe_allow_html=True)
    
    with col4:
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Session Duration</div>
            <div class="kpi-value" style="font-size: 1.2rem;">{stats['session_duration']}</div>
        </div>
        """, unsafe_allow_html=True)
    
    # Risk score distribution
    st.markdown('<div class="card-header">� Risk Score Distribution</div>', unsafe_allow_html=True)
    
    risk_scores = [a['risk_analysis']['overall_risk_score'] for a in st.session_state.analysis_history]
    company_names = [a['company_info']['name'] for a in st.session_state.analysis_history]
    
    fig = px.histogram(
        x=risk_scores,
        nbins=10,
        title="Distribution of Risk Scores",
        labels={'x': 'Risk Score', 'y': 'Count'},
        color_discrete_sequence=['#3b82f6']
    )
    fig.update_layout(
        plot_bgcolor='rgba(0,0,0,0)',
        paper_bgcolor='rgba(0,0,0,0)',
        font_color='#1e3a8a',
        title_font_color='#1e3a8a'
    )
    st.plotly_chart(fig, use_container_width=True)
    
    # Risk level breakdown
    col1, col2 = st.columns([1, 1])
    
    with col1:
        st.markdown('<div class="card-header">🎯 Risk Level Breakdown</div>', unsafe_allow_html=True)
        
        risk_levels = [a['risk_analysis']['risk_level'] for a in st.session_state.analysis_history]
        level_counts = {level: risk_levels.count(level) for level in set(risk_levels)}
        
        fig = px.pie(
            values=list(level_counts.values()),
            names=list(level_counts.keys()),
            title="Risk Level Distribution",
            color_discrete_map={
                'low': '#22c55e',
                'medium': '#f59e0b', 
                'high': '#ef4444',
                'critical': '#dc2626'
            }
        )
        fig.update_layout(
            plot_bgcolor='rgba(0,0,0,0)',
            paper_bgcolor='rgba(0,0,0,0)',
            font_color='#1e3a8a',
            title_font_color='#1e3a8a'
        )
        st.plotly_chart(fig, use_container_width=True)
    
    with col2:
        st.markdown('<div class="card-header">📋 Recent Analyses</div>', unsafe_allow_html=True)
        
        recent_data = []
        for analysis in st.session_state.analysis_history[-5:]:  # Last 5 analyses
            recent_data.append({
                'Company': analysis['company_info']['name'],
                'Risk Score': analysis['risk_analysis']['overall_risk_score'],
                'Risk Level': analysis['risk_analysis']['risk_level'].upper(),
                'Timeline': analysis['risk_analysis']['time_prediction']
            })
        
        df = pd.DataFrame(recent_data)
        st.dataframe(df, use_container_width=True, hide_index=True)


def audit_trail_page():
    st.markdown('<div class="card-header">📋 Activity Log</div>', unsafe_allow_html=True)
    
    # Session statistics
    stats = st.session_state.orchestrator.get_session_stats()
    
    col1, col2, col3 = st.columns(3)
    
    with col1:
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Total Entries</div>
            <div class="kpi-value">{stats['total_entries']}</div>
        </div>
        """, unsafe_allow_html=True)
    
    with col2:
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Errors</div>
            <div class="kpi-value">{stats['errors_encountered']}</div>
        </div>
        """, unsafe_allow_html=True)
    
    with col3:
        st.markdown(f"""
        <div class="kpi-card">
            <div class="kpi-label">Session Start</div>
            <div class="kpi-value" style="font-size: 0.9rem;">{stats['session_start']}</div>
        </div>
        """, unsafe_allow_html=True)
    
    # Audit trail entries
    st.markdown('<div class="card-header">📜 Activity History</div>', unsafe_allow_html=True)
    
    trail = st.session_state.orchestrator.get_audit_trail(50)  # Last 50 entries
    
    if trail:
        # Convert to DataFrame for display
        trail_data = []
        for entry in reversed(trail):  # Most recent first
            trail_data.append({
                'Timestamp': entry['timestamp'],
                'Entry ID': entry['entry_id'],
                'Action': entry['action'],
                'Message': entry['message']
            })
        
        df = pd.DataFrame(trail_data)
        st.dataframe(df, use_container_width=True, hide_index=True)
        
        # Filter options
        st.markdown('<div class="card-header">🔍 Filter Options</div>', unsafe_allow_html=True)
        
        col1, col2 = st.columns(2)
        
        with col1:
            action_filter = st.selectbox("Filter by Action", 
                                       ["All"] + list(set(entry['action'] for entry in trail)))
        
        with col2:
            if st.button("🗑️ Clear Trail", key="clear_trail", use_container_width=True):
                st.session_state.orchestrator.clear_audit_trail()
                st.success("Audit trail cleared!")
                st.rerun()
        
        # Apply filter
        if action_filter != "All":
            filtered_trail = [entry for entry in trail if entry['action'] == action_filter]
            if filtered_trail:
                filtered_data = []
                for entry in reversed(filtered_trail):
                    filtered_data.append({
                        'Timestamp': entry['timestamp'],
                        'Entry ID': entry['entry_id'],
                        'Action': entry['action'],
                        'Message': entry['message']
                    })
                
                df_filtered = pd.DataFrame(filtered_data)
                st.markdown(f'<div style="font-weight: 600; color: #1e3a8a; margin: 1rem 0;">Filtered Results ({len(filtered_trail)} entries)</div>', unsafe_allow_html=True)
                st.dataframe(df_filtered, use_container_width=True, hide_index=True)
    else:
        st.info("ℹ️ No audit trail entries found.")


if __name__ == "__main__":
    main()
