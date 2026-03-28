"""
Event Agent for detecting business events that indicate layoff risk
"""

import random
from datetime import datetime, timedelta
from typing import Dict, List


class EventAgent:
    """Detects and simulates business events that may indicate layoff risk"""
    
    def __init__(self):
        self.high_risk_events = [
            "CEO resignation",
            "CFO departure", 
            "Massive restructuring",
            "Cost cutting initiative",
            "Hiring freeze announced",
            "Division closure",
            "Office closure",
            "Merger integration challenges",
            "Revenue warning",
            "Quarterly earnings miss"
        ]
        
        self.medium_risk_events = [
            "Executive departure",
            "Department reorganization",
            "Budget cuts",
            "Reduced guidance",
            "Delayed projects",
            "Vendor contract termination"
        ]
    
    def detect_business_events(self, company_name: str, ticker: str) -> Dict:
        """Detect business events that may indicate layoff risk"""
        try:
            # Simulate event detection (in real implementation, this would scan news sources)
            detected_events = []
            
            # Randomly generate events based on probability
            if random.random() < 0.3:  # 30% chance of high-risk event
                event = random.choice(self.high_risk_events)
                detected_events.append({
                    'event': event,
                    'severity': 'high',
                    'date': (datetime.now() - timedelta(days=random.randint(1, 30))).strftime('%Y-%m-%d'),
                    'impact_score': random.randint(20, 35)
                })
            
            if random.random() < 0.5:  # 50% chance of medium-risk event
                event = random.choice(self.medium_risk_events)
                detected_events.append({
                    'event': event,
                    'severity': 'medium',
                    'date': (datetime.now() - timedelta(days=random.randint(1, 30))).strftime('%Y-%m-%d'),
                    'impact_score': random.randint(10, 20)
                })
            
            # Calculate total event risk
            total_event_risk = sum(event['impact_score'] for event in detected_events)
            
            # Categorize event risk level
            if total_event_risk >= 30:
                event_risk_level = 'high'
            elif total_event_risk >= 15:
                event_risk_level = 'medium'
            else:
                event_risk_level = 'low'
            
            return {
                'detected_events': detected_events,
                'total_events': len(detected_events),
                'event_risk_score': total_event_risk,
                'risk_contribution': min(25, total_event_risk),  # Cap at 25
                'event_risk_level': event_risk_level,
                'last_updated': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            }
            
        except Exception as e:
            print(f"Event agent error: {e}")
            return {
                'detected_events': [],
                'total_events': 0,
                'event_risk_score': 0,
                'risk_contribution': 10,
                'event_risk_level': 'unknown',
                'last_updated': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
                'error': str(e)
            }
    
    def simulate_specific_event(self, event_type: str) -> Dict:
        """Simulate a specific business event for testing"""
        event_map = {
            'ceo_exit': {
                'event': 'CEO resignation',
                'severity': 'high',
                'impact_score': 30
            },
            'hiring_freeze': {
                'event': 'Hiring freeze announced',
                'severity': 'high', 
                'impact_score': 25
            },
            'restructuring': {
                'event': 'Massive restructuring',
                'severity': 'high',
                'impact_score': 35
            },
            'cost_cutting': {
                'event': 'Cost cutting initiative',
                'severity': 'medium',
                'impact_score': 20
            }
        }
        
        event_data = event_map.get(event_type, {
            'event': 'Unknown event',
            'severity': 'low',
            'impact_score': 5
        })
        
        return {
            'event': event_data['event'],
            'severity': event_data['severity'],
            'date': datetime.now().strftime('%Y-%m-%d'),
            'impact_score': event_data['impact_score'],
            'risk_contribution': min(25, event_data['impact_score'])
        }
