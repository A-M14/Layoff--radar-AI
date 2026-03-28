# 🎯 Layoff Radar AI - Predictive Workforce Risk Intelligence System

A cutting-edge multi-agent AI system that predicts layoff risk using real-time data analysis and sophisticated risk modeling. Built for hackathon excellence with production-ready architecture and stunning dark-themed UI.

## 🚀 Features

### Core Capabilities
- **🤖 Multi-Agent System**: Four specialized AI agents working in harmony
  - **News Agent**: Sentiment analysis using NewsAPI + TextBlob
  - **Stock Agent**: Real-time stock performance analysis with yfinance
  - **Hiring Agent**: Job posting trend monitoring
  - **Event Agent**: Business event detection and impact assessment

### Advanced Analytics
- **📊 Risk Engine**: Weighted scoring algorithm (0-100 scale)
- **⏰ Timeline Prediction**: 1-2 months, 2-4 months, or low probability forecasts
- **🔍 Explainability**: Transparent factor breakdown with contribution analysis
- **🚨 Alert System**: Critical (>75%), Warning (>50%), and Info level alerts

### Interactive Features
- **⚖️ Company Comparison**: Side-by-side risk analysis with visualizations
- **🔮 What-If Simulation**: Dynamic risk recalculation with adjustable parameters
- **📈 Dashboard**: Analytics with charts and session statistics
- **📋 Audit Trail**: Complete step-by-step logging system

### UI/UX Excellence
- **🌙 Dark Cyber Theme**: Professional #0E1117 background with neon blue accents
- **🎨 Beautiful Cards**: Metric cards with color-coded risk levels
- **📊 Rich Visualizations**: Interactive charts using Plotly
- **⚡ Real-time Updates**: Loading spinners and dynamic content

## 🛠 Tech Stack

### Backend
- **Python 3.8+**: Core programming language
- **yfinance**: Real-time stock market data
- **requests**: HTTP client for API calls
- **TextBlob**: Natural language sentiment analysis
- **pandas**: Data manipulation and analysis

### Frontend
- **Streamlit**: Interactive web application framework
- **Plotly**: Interactive charts and visualizations
- **Custom CSS**: Dark theme with cyber aesthetics

### External APIs
- **NewsAPI**: Real-time news sentiment analysis (optional)
- **Yahoo Finance**: Stock market data via yfinance

## 📁 Project Structure

```
layoff-radar-ai/
├── backend/
│   ├── agents.py          # News, Stock, and Hiring agents
│   ├── event_agent.py      # Business event detection
│   ├── risk_engine.py     # Risk scoring algorithm
│   └── orchestrator.py    # Main coordinator with audit trail
├── frontend/
│   └── app.py             # Streamlit dashboard
├── requirements.txt       # Python dependencies
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- pip package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd layoff-radar-ai
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Set up environment variables (optional)**
   ```bash
   # For enhanced news sentiment analysis
   export NEWS_API_KEY="your_newsapi_key_here"
   ```
   
   *Get your free API key from [NewsAPI.org](https://newsapi.org/)*

4. **Run the application**
   ```bash
   streamlit run frontend/app.py
   ```

5. **Open your browser**
   Navigate to `http://localhost:8501`

## 📖 Usage Guide

### Single Company Analysis
1. Enter company name (e.g., "Apple Inc.")
2. Enter stock ticker (e.g., "AAPL")
3. Click "Analyze Risk"
4. View comprehensive risk breakdown with:
   - Overall risk score (0-100)
   - Risk level and timeline prediction
   - Factor contribution analysis
   - Alert recommendations

### Company Comparison
1. Enter details for Company 1
2. Enter details for Company 2
3. Click "Compare Companies"
4. View side-by-side analysis with:
   - Risk score comparison
   - Factor-by-factor breakdown
   - Visual charts
   - Investment recommendations

### What-If Simulation
1. Select a previous analysis as baseline
2. Adjust stock change percentage (-50% to +50%)
3. Adjust hiring change percentage (-100% to +100%)
4. Click "Run Simulation"
5. View impact analysis with new risk score

### Dashboard Analytics
- View session statistics
- Risk score distribution charts
- Risk level breakdown pie charts
- Recent analyses history table

### Audit Trail
- Complete activity logging
- Filter by action type
- Session statistics
- Error tracking

## 🧠 Risk Scoring Algorithm

The risk engine uses a weighted scoring system:

```python
Weights = {
    'news_sentiment': 0.25,    # Negative sentiment increases risk
    'stock_performance': 0.25,  # Volatility and losses increase risk  
    'hiring_trends': 0.25,     # Hiring drops increase risk
    'business_events': 0.25    # Negative events increase risk
}
```

### Risk Levels
- **Critical** (75-100): Immediate layoff risk
- **High** (50-74): Elevated layoff risk
- **Medium** (30-49): Moderate layoff risk
- **Low** (0-29): Low layoff probability

## 🔧 Configuration

### Environment Variables
```bash
NEWS_API_KEY=your_api_key_here  # Optional, for enhanced news analysis
```

### Customization
- Modify weights in `risk_engine.py`
- Adjust risk thresholds in `risk_engine.py`
- Customize UI colors in `frontend/app.py` CSS section

## 🎯 Demo Data

The system includes robust fallback mechanisms:
- **Mock News**: Simulated news articles when NewsAPI unavailable
- **Mock Stock**: Simulated stock data when yfinance fails
- **Random Events**: Simulated business events for testing

## 🚨 Error Handling

- Graceful degradation when APIs are unavailable
- Comprehensive error logging in audit trail
- User-friendly error messages
- Automatic fallback to mock data

## 🏆 Hackathon Impact

### Business Value
- **Risk Mitigation**: Early warning system for workforce planning
- **Investment Decisions**: Data-driven portfolio risk assessment
- **HR Planning**: Proactive talent management strategies
- **Competitive Intelligence**: Industry-wide risk monitoring

### Technical Excellence
- **Production-Ready**: Modular architecture with clean code
- **Scalable Design**: Easy to extend with new agents
- **Comprehensive Testing**: Robust error handling and fallbacks
- **Professional UI**: Enterprise-grade dashboard design

### Innovation
- **Multi-Agent Architecture**: Sophisticated AI agent coordination
- **Explainable AI**: Transparent risk factor breakdown
- **Real-Time Analysis**: Live data processing and visualization
- **Interactive Simulation**: Dynamic what-if scenario modeling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- **NewsAPI**: For providing news sentiment data
- **yfinance**: For stock market data access
- **Streamlit**: For the amazing web app framework
- **Plotly**: For interactive visualizations

## 📞 Support

For questions, issues, or suggestions:
- Create an issue in the repository
- Check the audit trail for debugging
- Review the comprehensive error messages

---

**Built with ❤️ for hackathon excellence**

*Transforming workforce risk prediction with AI-powered intelligence*
