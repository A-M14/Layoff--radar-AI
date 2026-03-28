"""
Orchestrator - Main coordinator for the Layoff Radar AI system
"""

from datetime import datetime
from typing import Dict, List, Optional
import json

from agents import NewsAgent, StockAgent, HiringAgent
from event_agent import EventAgent
from risk_engine import RiskEngine


class LayoffOrchestrator:
    """Main orchestrator that coordinates all agents and provides audit trail"""
    
    def __init__(self):
        self.news_agent = NewsAgent()
        self.stock_agent = StockAgent()
        self.hiring_agent = HiringAgent()
        self.event_agent = EventAgent()
        self.risk_engine = RiskEngine()
        
        self.audit_trail = []
        self.session_start = datetime.now()
    
    def analyze_company(self, company_name: str, ticker: str) -> Dict:
        """Complete analysis of a company's layoff risk"""
        
        analysis_id = f"analysis_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
        
        # Start audit trail entry
        self._add_audit_entry(analysis_id, "START", f"Starting analysis for {company_name} ({ticker})")
        
        try:
            # Execute all agents
            self._add_audit_entry(analysis_id, "NEWS_AGENT", "Fetching news sentiment data")
            news_data = self.news_agent.fetch_news_sentiment(company_name, ticker)
            self._add_audit_entry(analysis_id, "NEWS_AGENT_COMPLETE", 
                                f"News analysis complete. Sentiment: {news_data.get('sentiment_score', 0):.2f}")
            
            self._add_audit_entry(analysis_id, "STOCK_AGENT", "Analyzing stock performance")
            stock_data = self.stock_agent.analyze_stock_performance(ticker)
            self._add_audit_entry(analysis_id, "STOCK_AGENT_COMPLETE", 
                                f"Stock analysis complete. Change: {stock_data.get('change_percent', 0):.2f}%")
            
            self._add_audit_entry(analysis_id, "HIRING_AGENT", "Analyzing hiring trends")
            hiring_data = self.hiring_agent.analyze_hiring_trends(company_name)
            self._add_audit_entry(analysis_id, "HIRING_AGENT_COMPLETE", 
                                f"Hiring analysis complete. Trend: {hiring_data.get('trend', 'Unknown')}")
            
            self._add_audit_entry(analysis_id, "EVENT_AGENT", "Detecting business events")
            event_data = self.event_agent.detect_business_events(company_name, ticker)
            self._add_audit_entry(analysis_id, "EVENT_AGENT_COMPLETE", 
                                f"Event detection complete. Events found: {event_data.get('total_events', 0)}")
            
            # Calculate risk score
            self._add_audit_entry(analysis_id, "RISK_ENGINE", "Calculating comprehensive risk score")
            risk_analysis = self.risk_engine.calculate_risk_score(
                news_data, stock_data, hiring_data, event_data
            )
            self._add_audit_entry(analysis_id, "RISK_ENGINE_COMPLETE", 
                                f"Risk calculation complete. Score: {risk_analysis.get('overall_risk_score', 0)}")
            
            # Compile complete analysis
            complete_analysis = {
                'analysis_id': analysis_id,
                'company_info': {
                    'name': company_name,
                    'ticker': ticker
                },
                'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
                'raw_data': {
                    'news': news_data,
                    'stock': stock_data,
                    'hiring': hiring_data,
                    'events': event_data
                },
                'risk_analysis': risk_analysis,
                'status': 'completed'
            }
            
            self._add_audit_entry(analysis_id, "COMPLETE", "Analysis completed successfully")
            
            return complete_analysis
            
        except Exception as e:
            error_msg = f"Analysis failed: {str(e)}"
            self._add_audit_entry(analysis_id, "ERROR", error_msg)
            
            return {
                'analysis_id': analysis_id,
                'company_info': {
                    'name': company_name,
                    'ticker': ticker
                },
                'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
                'error': error_msg,
                'status': 'failed'
            }
    
    def compare_companies(self, company1_data: Dict, company2_data: Dict) -> Dict:
        """Compare layoff risk between two companies"""
        
        comparison_id = f"comparison_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
        
        self._add_audit_entry(comparison_id, "COMPARE_START", 
                            f"Starting comparison between {company1_data['company_info']['name']} and {company2_data['company_info']['name']}")
        
        try:
            # Extract risk scores
            score1 = company1_data['risk_analysis']['overall_risk_score']
            score2 = company2_data['risk_analysis']['overall_risk_score']
            
            level1 = company1_data['risk_analysis']['risk_level']
            level2 = company2_data['risk_analysis']['risk_level']
            
            # Determine higher risk
            if score1 > score2:
                higher_risk = company1_data['company_info']['name']
                risk_difference = score1 - score2
            elif score2 > score1:
                higher_risk = company2_data['company_info']['name']
                risk_difference = score2 - score1
            else:
                higher_risk = "Equal risk"
                risk_difference = 0
            
            comparison = {
                'comparison_id': comparison_id,
                'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
                'company1': {
                    'name': company1_data['company_info']['name'],
                    'ticker': company1_data['company_info']['ticker'],
                    'risk_score': score1,
                    'risk_level': level1,
                    'time_prediction': company1_data['risk_analysis']['time_prediction']
                },
                'company2': {
                    'name': company2_data['company_info']['name'],
                    'ticker': company2_data['company_info']['ticker'],
                    'risk_score': score2,
                    'risk_level': level2,
                    'time_prediction': company2_data['risk_analysis']['time_prediction']
                },
                'analysis': {
                    'higher_risk_company': higher_risk,
                    'risk_difference': round(risk_difference, 1),
                    'risk_gap_percentage': round((risk_difference / max(score1, score2)) * 100, 1) if max(score1, score2) > 0 else 0,
                    'recommendation': self._get_comparison_recommendation(score1, score2, level1, level2)
                },
                'breakdown_comparison': {
                    'news_sentiment': {
                        'company1': company1_data['risk_analysis']['breakdown']['news_sentiment']['score'],
                        'company2': company2_data['risk_analysis']['breakdown']['news_sentiment']['score']
                    },
                    'stock_performance': {
                        'company1': company1_data['risk_analysis']['breakdown']['stock_performance']['score'],
                        'company2': company2_data['risk_analysis']['breakdown']['stock_performance']['score']
                    },
                    'hiring_trends': {
                        'company1': company1_data['risk_analysis']['breakdown']['hiring_trends']['score'],
                        'company2': company2_data['risk_analysis']['breakdown']['hiring_trends']['score']
                    },
                    'business_events': {
                        'company1': company1_data['risk_analysis']['breakdown']['business_events']['score'],
                        'company2': company2_data['risk_analysis']['breakdown']['business_events']['score']
                    }
                }
            }
            
            self._add_audit_entry(comparison_id, "COMPARE_COMPLETE", "Company comparison completed")
            
            return comparison
            
        except Exception as e:
            error_msg = f"Comparison failed: {str(e)}"
            self._add_audit_entry(comparison_id, "COMPARE_ERROR", error_msg)
            
            return {
                'comparison_id': comparison_id,
                'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
                'error': error_msg,
                'status': 'failed'
            }
    
    def run_what_if_simulation(self, base_analysis: Dict, 
                              stock_change: float = 0, 
                              hiring_change: float = 0) -> Dict:
        """Run what-if simulation on base analysis"""
        
        sim_id = f"simulation_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
        
        self._add_audit_entry(sim_id, "SIMULATION_START", 
                            f"Starting what-if simulation with stock_change={stock_change}%, hiring_change={hiring_change}%")
        
        try:
            base_score = base_analysis['risk_analysis']['overall_risk_score']
            
            simulation_result = self.risk_engine.simulate_what_if(
                base_score, stock_change, hiring_change
            )
            
            simulation_result['simulation_id'] = sim_id
            simulation_result['timestamp'] = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            simulation_result['base_company'] = base_analysis['company_info']
            
            self._add_audit_entry(sim_id, "SIMULATION_COMPLETE", 
                                f"Simulation complete. New score: {simulation_result['adjusted_score']}")
            
            return simulation_result
            
        except Exception as e:
            error_msg = f"Simulation failed: {str(e)}"
            self._add_audit_entry(sim_id, "SIMULATION_ERROR", error_msg)
            
            return {
                'simulation_id': sim_id,
                'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
                'error': error_msg,
                'status': 'failed'
            }
    
    def get_audit_trail(self, limit: int = 50) -> List[Dict]:
        """Get audit trail entries"""
        return self.audit_trail[-limit:] if limit > 0 else self.audit_trail
    
    def clear_audit_trail(self):
        """Clear audit trail"""
        self.audit_trail = []
        self.session_start = datetime.now()
    
    def get_session_stats(self) -> Dict:
        """Get current session statistics"""
        total_entries = len(self.audit_trail)
        analyses = len([entry for entry in self.audit_trail if 'analysis_' in entry['entry_id']])
        comparisons = len([entry for entry in self.audit_trail if 'comparison_' in entry['entry_id']])
        simulations = len([entry for entry in self.audit_trail if 'simulation_' in entry['entry_id']])
        errors = len([entry for entry in self.audit_trail if entry['action'] == 'ERROR'])
        
        return {
            'session_start': self.session_start.strftime('%Y-%m-%d %H:%M:%S'),
            'total_entries': total_entries,
            'analyses_completed': analyses,
            'comparisons_completed': comparisons,
            'simulations_completed': simulations,
            'errors_encountered': errors,
            'session_duration': str(datetime.now() - self.session_start).split('.')[0]
        }
    
    def _add_audit_entry(self, entry_id: str, action: str, message: str):
        """Add entry to audit trail"""
        audit_entry = {
            'entry_id': entry_id,
            'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'action': action,
            'message': message
        }
        self.audit_trail.append(audit_entry)
    
    def _get_comparison_recommendation(self, score1: float, score2: float, 
                                    level1: str, level2: str) -> str:
        """Get recommendation based on company comparison"""
        if level1 == 'critical' or level2 == 'critical':
            return "Immediate attention required for high-risk company. Consider divesting or reducing exposure."
        elif level1 == 'high' or level2 == 'high':
            return "Monitor high-risk company closely. Review employment contracts and contingency plans."
        elif abs(score1 - score2) > 30:
            return "Significant risk disparity between companies. Review portfolio allocation."
        else:
            return "Both companies have comparable risk levels. Continue standard monitoring."
