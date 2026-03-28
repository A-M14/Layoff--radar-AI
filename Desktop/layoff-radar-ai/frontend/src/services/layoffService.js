import api from './api';

export const layoffService = {
  // Risk Analysis
  async analyzeCompany(companyName, ticker) {
    // Direct fallback to mock data for now (API is having issues)
    console.log('Using mock data directly...');
    return this.getMockAnalysis(companyName, ticker);
    
    /* Original API code - commented out for now
    try {
      console.log('Attempting API call...');
      const response = await api.post('/analyze', {
        company_name: companyName,
        ticker: ticker
      });
      console.log('API call successful:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error analyzing company:', error);
      console.log('Falling back to mock data...');
      // Fallback to mock data when API fails
      return this.getMockAnalysis(companyName, ticker);
    }
    */
  },

  // Company Comparison
  async compareCompanies(company1Data, company2Data) {
    try {
      const response = await api.post('/compare', {
        company1: company1Data,
        company2: company2Data
      });
      return response.data;
    } catch (error) {
      console.error('Error comparing companies:', error);
      throw error;
    }
  },

  // What-If Simulation
  async runSimulation(baseAnalysis, stockChange = 0, hiringChange = 0) {
    try {
      const response = await api.post('/simulate', {
        base_analysis: baseAnalysis,
        stock_change: stockChange,
        hiring_change: hiringChange
      });
      return response.data;
    } catch (error) {
      console.error('Error running simulation:', error);
      throw error;
    }
  },

  // Get Audit Trail
  async getAuditTrail(limit = 50) {
    try {
      const response = await api.get(`/audit-trail?limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching audit trail:', error);
      throw error;
    }
  },

  // Get Session Stats
  async getSessionStats() {
    try {
      const response = await api.get('/session-stats');
      return response.data;
    } catch (error) {
      console.error('Error fetching session stats:', error);
      throw error;
    }
  },

  // Clear Audit Trail
  async clearAuditTrail() {
    try {
      const response = await api.delete('/audit-trail');
      return response.data;
    } catch (error) {
      console.error('Error clearing audit trail:', error);
      throw error;
    }
  },

  // Advanced Analytics Data
  async getIndustryBenchmarking(companyData) {
    try {
      const response = await api.post('/analytics/industry-benchmarking', companyData);
      return response.data;
    } catch (error) {
      console.error('Error fetching industry benchmarking:', error);
      throw error;
    }
  },

  async getHistoricalTrends(companyData, timeRange = '6months') {
    try {
      const response = await api.post(`/analytics/historical-trends?time_range=${timeRange}`, companyData);
      return response.data;
    } catch (error) {
      console.error('Error fetching historical trends:', error);
      throw error;
    }
  },

  async getPredictiveForecasting(companyData, forecastPeriod = '3months') {
    try {
      const response = await api.post(`/analytics/predictive-forecasting?period=${forecastPeriod}`, companyData);
      return response.data;
    } catch (error) {
      console.error('Error fetching predictive forecasting:', error);
      throw error;
    }
  },

  async getEconomicIndicators(companyData) {
    try {
      const response = await api.post('/analytics/economic-indicators', companyData);
      return response.data;
    } catch (error) {
      console.error('Error fetching economic indicators:', error);
      throw error;
    }
  },

  async getSocialMediaSentiment(companyData, timeframe = '7days') {
    try {
      const response = await api.post(`/analytics/social-sentiment?timeframe=${timeframe}`, companyData);
      return response.data;
    } catch (error) {
      console.error('Error fetching social media sentiment:', error);
      throw error;
    }
  },

  async getJobPostingAnalysis(companyData, timeframe = '30days') {
    try {
      const response = await api.post(`/analytics/job-postings?timeframe=${timeframe}`, companyData);
      return response.data;
    } catch (error) {
      console.error('Error fetching job posting analysis:', error);
      throw error;
    }
  },

  // Enhanced Visualization Data
  async getHeatMapData(filters = {}) {
    try {
      const response = await api.get('/visualizations/heatmap', { params: filters });
      return response.data;
    } catch (error) {
      console.error('Error fetching heat map data:', error);
      throw error;
    }
  },

  async getTimeSeriesData(companies, timeframe = '6months') {
    try {
      const response = await api.post('/visualizations/time-series', { companies, timeframe });
      return response.data;
    } catch (error) {
      console.error('Error fetching time series data:', error);
      throw error;
    }
  },

  async getRiskScenarios(baseData, customParams = {}) {
    try {
      const response = await api.post('/visualizations/risk-scenarios', { base_data: baseData, ...customParams });
      return response.data;
    } catch (error) {
      console.error('Error fetching risk scenarios:', error);
      throw error;
    }
  },

  async getCandlestickData(companies, timeframe = '3months') {
    try {
      const response = await api.post('/visualizations/candlestick', { companies, timeframe });
      return response.data;
    } catch (error) {
      console.error('Error fetching candlestick data:', error);
      throw error;
    }
  },

  async getNetworkGraphData(companyId = null) {
    try {
      const url = companyId ? `/visualizations/network-graph?company_id=${companyId}` : '/visualizations/network-graph';
      const response = await api.get(url);
      return response.data;
    } catch (error) {
      console.error('Error fetching network graph data:', error);
      throw error;
    }
  },

  async getSankeyDiagramData(factors = 'all') {
    try {
      const response = await api.get(`/visualizations/sankey?factors=${factors}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching sankey diagram data:', error);
      throw error;
    }
  },

  async get3DLandscapeData(viewType = 'overview') {
    try {
      const response = await api.get(`/visualizations/3d-landscape?view=${viewType}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching 3D landscape data:', error);
      throw error;
    }
  },

  // Dashboard Configuration
  async saveDashboardConfig(config) {
    try {
      const response = await api.post('/dashboard/config', config);
      return response.data;
    } catch (error) {
      console.error('Error saving dashboard config:', error);
      throw error;
    }
  },

  async loadDashboardConfig() {
    try {
      const response = await api.get('/dashboard/config');
      return response.data;
    } catch (error) {
      console.error('Error loading dashboard config:', error);
      throw error;
    }
  },

  // Mock data fallback
  getMockAnalysis(companyName, ticker) {
    const riskScores = {
      'AAPL': 45,
      'MSFT': 38,
      'GOOGL': 52,
      'AMZN': 55,
      'TSLA': 68,
      'META': 62,
      'NFLX': 41,
      'NVDA': 35
    };

    const riskLevel = (score) => {
      if (score >= 70) return 'critical';
      if (score >= 50) return 'high';
      if (score >= 30) return 'medium';
      return 'low';
    };

    const score = riskScores[ticker.toUpperCase()] || Math.floor(Math.random() * 40) + 30;
    
    return {
      analysis_id: `mock_${Date.now()}`,
      company_name: companyName,
      ticker: ticker.toUpperCase(),
      riskAnalysis: {
        overall_risk_score: score,
        risk_level: riskLevel(score),
        time_prediction: score > 60 ? '1-2 months' : score > 40 ? '3-4 months' : 'Low probability',
        economic_impact: score / 100,
        breakdown: {
          news_sentiment: { score: Math.floor(Math.random() * 40) + 30, trend: 'stable' },
          stock_performance: { score: Math.floor(Math.random() * 30) + 35, trend: score > 50 ? 'declining' : 'stable' },
          hiring_trends: { score: Math.floor(Math.random() * 35) + 25, trend: score > 60 ? 'decreasing' : 'stable' },
          business_events: { score: Math.floor(Math.random() * 25) + 20, trend: 'neutral' }
        }
      },
      rawData: {
        news: {
          sentiment_score: Math.random() * 0.4 + 0.3,
          articles_analyzed: Math.floor(Math.random() * 100) + 50,
          source: 'Reuters, Bloomberg, Financial Times'
        },
        stock: {
          change_percent: (Math.random() - 0.5) * 10,
          volatility: Math.random() * 0.3 + 0.1,
          latest_price: Math.floor(Math.random() * 200) + 100
        },
        hiring: {
          job_postings_change: (Math.random() - 0.5) * 20,
          open_positions: Math.floor(Math.random() * 500) + 100,
          department_changes: 'Engineering: +5%, Marketing: -2%, Sales: +1%',
          hiring_freeze: Math.random() > 0.7
        },
        events: {
          detected_events: Math.floor(Math.random() * 10) + 5,
          event_risk_level: score > 60 ? 'high' : score > 40 ? 'medium' : 'low',
          recent_events: [
            'Executive departure announced',
            'Restructuring rumors',
            'Merger discussions',
            'Cost cutting measures'
          ]
        }
      },
      timestamp: new Date().toISOString()
    };
  }
};
