"""
Risk Engine for calculating layoff risk scores
"""

from typing import Dict, List, Tuple
from datetime import datetime


class RiskEngine:
    """Calculates layoff risk scores based on multiple signals"""
    
    def __init__(self):
        self.weights = {
            'news_sentiment': 0.25,
            'stock_performance': 0.25,
            'hiring_trends': 0.25,
            'business_events': 0.25
        }
        
        # Risk thresholds
        self.critical_threshold = 75
        self.warning_threshold = 50
    
    def calculate_risk_score(self, 
                           news_data: Dict, 
                           stock_data: Dict, 
                           hiring_data: Dict, 
                           event_data: Dict) -> Dict:
        """Calculate overall layoff risk score"""
        
        try:
            # Extract risk contributions from each agent
            news_risk = news_data.get('risk_contribution', 0)
            stock_risk = stock_data.get('risk_contribution', 0)
            hiring_risk = hiring_data.get('risk_contribution', 0)
            event_risk = event_data.get('risk_contribution', 0)
            
            # Calculate weighted risk score
            weighted_news = news_risk * self.weights['news_sentiment']
            weighted_stock = stock_risk * self.weights['stock_performance']
            weighted_hiring = hiring_risk * self.weights['hiring_trends']
            weighted_events = event_risk * self.weights['business_events']
            
            total_risk_score = weighted_news + weighted_stock + weighted_hiring + weighted_events
            
            # Normalize to 0-100 scale
            normalized_score = min(100, max(0, total_risk_score * 2))
            
            # Determine risk level and time prediction
            risk_level = self._determine_risk_level(normalized_score)
            time_prediction = self._predict_layoff_timeline(normalized_score, event_data)
            
            # Create detailed breakdown
            breakdown = {
                'news_sentiment': {
                    'score': news_risk,
                    'weighted_score': weighted_news,
                    'weight': self.weights['news_sentiment'],
                    'details': {
                        'sentiment_score': news_data.get('sentiment_score', 0),
                        'articles_analyzed': news_data.get('articles_analyzed', 0),
                        'source': news_data.get('source', 'Unknown')
                    }
                },
                'stock_performance': {
                    'score': stock_risk,
                    'weighted_score': weighted_stock,
                    'weight': self.weights['stock_performance'],
                    'details': {
                        'change_percent': stock_data.get('change_percent', 0),
                        'volatility': stock_data.get('volatility', 0),
                        'latest_price': stock_data.get('latest_price', 0)
                    }
                },
                'hiring_trends': {
                    'score': hiring_risk,
                    'weighted_score': weighted_hiring,
                    'weight': self.weights['hiring_trends'],
                    'details': {
                        'change_percent': hiring_data.get('change_percent', 0),
                        'hiring_freeze': hiring_data.get('hiring_freeze', False),
                        'trend': hiring_data.get('trend', 'Unknown')
                    }
                },
                'business_events': {
                    'score': event_risk,
                    'weighted_score': weighted_events,
                    'weight': self.weights['business_events'],
                    'details': {
                        'total_events': event_data.get('total_events', 0),
                        'event_risk_level': event_data.get('event_risk_level', 'low'),
                        'detected_events': event_data.get('detected_events', [])
                    }
                }
            }
            
            # Generate alert
            alert = self._generate_alert(normalized_score, risk_level)
            
            return {
                'overall_risk_score': round(normalized_score, 1),
                'risk_level': risk_level,
                'time_prediction': time_prediction,
                'alert': alert,
                'breakdown': breakdown,
                'calculation_timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
                'weights_used': self.weights
            }
            
        except Exception as e:
            print(f"Risk engine error: {e}")
            return {
                'overall_risk_score': 50.0,
                'risk_level': 'medium',
                'time_prediction': '2-4 months',
                'alert': {'level': 'warning', 'message': 'Risk calculation error - using fallback'},
                'breakdown': {},
                'calculation_timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
                'error': str(e)
            }
    
    def _determine_risk_level(self, score: float) -> str:
        """Determine risk level based on score"""
        if score >= self.critical_threshold:
            return 'critical'
        elif score >= self.warning_threshold:
            return 'high'
        elif score >= 30:
            return 'medium'
        else:
            return 'low'
    
    def _predict_layoff_timeline(self, score: float, event_data: Dict) -> str:
        """Predict timeline for potential layoffs"""
        high_risk_events = event_data.get('detected_events', [])
        has_immediate_events = any(event.get('severity') == 'high' for event in high_risk_events)
        
        if score >= self.critical_threshold:
            if has_immediate_events:
                return '1-2 months'
            else:
                return '2-4 months'
        elif score >= self.warning_threshold:
            return '3-6 months'
        elif score >= 30:
            return '6-12 months'
        else:
            return 'Low probability'
    
    def _generate_alert(self, score: float, risk_level: str) -> Dict:
        """Generate alert based on risk level"""
        if risk_level == 'critical':
            return {
                'level': 'critical',
                'message': 'CRITICAL: High layoff risk detected. Immediate monitoring required.',
                'color': '#FF4444',
                'icon': '🚨'
            }
        elif risk_level == 'high':
            return {
                'level': 'warning',
                'message': 'WARNING: Elevated layoff risk. Close monitoring recommended.',
                'color': '#FFA500',
                'icon': '⚠️'
            }
        elif risk_level == 'medium':
            return {
                'level': 'caution',
                'message': 'CAUTION: Moderate layoff risk. Regular monitoring advised.',
                'color': '#FFFF00',
                'icon': '⚡'
            }
        else:
            return {
                'level': 'info',
                'message': 'INFO: Low layoff risk. Continue normal monitoring.',
                'color': '#00FF00',
                'icon': '✅'
            }
    
    def simulate_what_if(self, 
                         base_score: float,
                         stock_change_adjustment: float = 0,
                         hiring_change_adjustment: float = 0) -> Dict:
        """Simulate risk score with adjusted parameters"""
        
        # Adjust stock risk contribution
        stock_adjustment = abs(stock_change_adjustment) * 2  # Convert percentage change to risk
        
        # Adjust hiring risk contribution
        if hiring_change_adjustment < -30:  # Hiring freeze
            hiring_adjustment = 30
        elif hiring_change_adjustment < -10:  # Significant drop
            hiring_adjustment = 20
        elif hiring_change_adjustment < 0:  # Moderate drop
            hiring_adjustment = 10
        else:
            hiring_adjustment = 0
        
        # Calculate new score
        adjustment = (stock_adjustment + hiring_adjustment) * 0.5  # Weighted adjustment
        new_score = min(100, max(0, base_score + adjustment))
        
        # Determine new risk level
        new_risk_level = self._determine_risk_level(new_score)
        
        return {
            'original_score': base_score,
            'adjusted_score': round(new_score, 1),
            'score_change': round(new_score - base_score, 1),
            'new_risk_level': new_risk_level,
            'stock_adjustment': stock_change_adjustment,
            'hiring_adjustment': hiring_change_adjustment,
            'recommendation': self._get_what_if_recommendation(new_score, base_score)
        }
    
    def _get_what_if_recommendation(self, new_score: float, base_score: float) -> str:
        """Get recommendation based on what-if simulation"""
        if new_score > base_score + 20:
            return "Significant risk increase detected. Consider immediate action."
        elif new_score > base_score + 10:
            return "Moderate risk increase. Enhanced monitoring recommended."
        elif new_score < base_score - 10:
            return "Risk decreased. Situation improving."
        else:
            return "Minimal change in risk level."
