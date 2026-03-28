"""
Multi-Agent System for Layoff Risk Prediction
"""

import os
import random
import requests
import yfinance as yf
from textblob import TextBlob
from datetime import datetime, timedelta
from typing import Dict, List, Tuple, Optional


class NewsAgent:
    """Fetches news and performs sentiment analysis"""
    
    def __init__(self):
        self.api_key = os.getenv('27c925b705ee4014a82b795d138f26dddi')
        self.base_url = "https://newsapi.org/v2/everything"
    
    def fetch_news_sentiment(self, company_name: str, ticker: str) -> Dict:
        """Fetch news and calculate sentiment score"""
        try:
            # Search for company news
            query = f"{company_name} OR {ticker}"
            
            if self.api_key:
                # Use NewsAPI if key is available
                params = {
                    'q': query,
                    'sortBy': 'publishedAt',
                    'from': (datetime.now() - timedelta(days=7)).isoformat(),
                    'to': datetime.now().isoformat(),
                    'language': 'en',
                    'pageSize': 10,
                    'apiKey': self.api_key
                }
                
                response = requests.get(self.base_url, params=params, timeout=10)
                response.raise_for_status()
                data = response.json()
                
                articles = data.get('articles', [])
            else:
                # Fallback to mock data
                articles = self._get_mock_news(company_name)
            
            # Analyze sentiment
            sentiments = []
            for article in articles[:5]:  # Analyze top 5 articles
                title = article.get('title', '')
                description = article.get('description', '')
                text = f"{title} {description}"
                
                if text.strip():
                    blob = TextBlob(text)
                    sentiment = blob.sentiment.polarity
                    sentiments.append(sentiment)
            
            # Calculate average sentiment
            avg_sentiment = sum(sentiments) / len(sentiments) if sentiments else 0
            
            # Convert to risk score (negative sentiment = higher risk)
            sentiment_risk = max(0, (1 - avg_sentiment) * 50)
            
            return {
                'sentiment_score': avg_sentiment,
                'risk_contribution': sentiment_risk,
                'articles_analyzed': len(sentiments),
                'source': 'NewsAPI' if self.api_key else 'Mock Data'
            }
            
        except Exception as e:
            print(f"News agent error: {e}")
            return {
                'sentiment_score': 0,
                'risk_contribution': 25,
                'articles_analyzed': 0,
                'source': 'Error - Fallback',
                'error': str(e)
            }
    
    def _get_mock_news(self, company_name: str) -> List[Dict]:
        """Generate mock news data for testing"""
        mock_articles = [
            {
                'title': f"{company_name} Reports Quarterly Earnings",
                'description': "Company meets expectations with steady growth."
            },
            {
                'title': f"{company_name} Announces Restructuring Plans",
                'description': "Company to reorganize operations for better efficiency."
            },
            {
                'title': f"{company_name} CEO Discusses Future Strategy",
                'description': "Leadership outlines vision for coming year."
            }
        ]
        return mock_articles


class StockAgent:
    """Fetches stock data and analyzes trends"""
    
    def analyze_stock_performance(self, ticker: str) -> Dict:
        """Analyze stock performance over last 5 days"""
        try:
            stock = yf.Ticker(ticker)
            
            # Get historical data for last 5 days
            end_date = datetime.now()
            start_date = end_date - timedelta(days=7)  # Get extra days to account for weekends
            
            hist = stock.history(start=start_date, end=end_date)
            
            if hist.empty:
                return self._get_mock_stock_data(ticker)
            
            # Calculate 5-day change
            if len(hist) >= 2:
                latest_close = hist['Close'].iloc[-1]
                previous_close = hist['Close'].iloc[0]
                change_percent = ((latest_close - previous_close) / previous_close) * 100
            else:
                change_percent = 0
            
            # Calculate volatility
            daily_returns = hist['Close'].pct_change().dropna()
            volatility = daily_returns.std() * 100 if len(daily_returns) > 1 else 0
            
            # Convert to risk score
            stock_risk = max(0, min(50, abs(change_percent) * 2 + volatility))
            
            return {
                'ticker': ticker,
                'change_percent': round(change_percent, 2),
                'volatility': round(volatility, 2),
                'risk_contribution': stock_risk,
                'data_points': len(hist),
                'latest_price': round(hist['Close'].iloc[-1], 2) if not hist.empty else 0
            }
            
        except Exception as e:
            print(f"Stock agent error: {e}")
            return self._get_mock_stock_data(ticker, error=str(e))
    
    def _get_mock_stock_data(self, ticker: str, error: str = None) -> Dict:
        """Generate mock stock data for testing"""
        change_percent = random.uniform(-10, 10)
        volatility = random.uniform(1, 5)
        stock_risk = max(0, min(50, abs(change_percent) * 2 + volatility))
        
        return {
            'ticker': ticker,
            'change_percent': round(change_percent, 2),
            'volatility': round(volatility, 2),
            'risk_contribution': stock_risk,
            'data_points': 5,
            'latest_price': round(random.uniform(50, 200), 2),
            'source': 'Mock Data',
            'error': error
        }


class HiringAgent:
    """Simulates hiring trends and job posting analysis"""
    
    def analyze_hiring_trends(self, company_name: str) -> Dict:
        """Analyze hiring trends and job posting changes"""
        try:
            # Simulate hiring data (in real implementation, this would scrape job boards)
            current_postings = random.randint(50, 500)
            previous_postings = current_postings + random.randint(-100, 100)
            
            # Calculate change percentage
            if previous_postings > 0:
                change_percent = ((current_postings - previous_postings) / previous_postings) * 100
            else:
                change_percent = 0
            
            # Simulate hiring freeze detection
            hiring_freeze = change_percent < -30
            
            # Calculate risk contribution
            if hiring_freeze:
                hiring_risk = 30
            elif change_percent < -10:
                hiring_risk = 20
            elif change_percent < 0:
                hiring_risk = 10
            else:
                hiring_risk = 0
            
            return {
                'current_postings': current_postings,
                'previous_postings': previous_postings,
                'change_percent': round(change_percent, 2),
                'hiring_freeze': hiring_freeze,
                'risk_contribution': hiring_risk,
                'trend': 'Decreasing' if change_percent < -5 else 'Stable' if abs(change_percent) <= 5 else 'Increasing'
            }
            
        except Exception as e:
            print(f"Hiring agent error: {e}")
            return {
                'current_postings': 0,
                'previous_postings': 0,
                'change_percent': 0,
                'hiring_freeze': False,
                'risk_contribution': 15,
                'trend': 'Unknown',
                'error': str(e)
            }
