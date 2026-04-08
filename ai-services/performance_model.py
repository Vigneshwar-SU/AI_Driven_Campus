"""
Performance Prediction Module

Provides machine learning models for:
- Predicting student academic performance
- Identifying at-risk students
- Recommending interventions
- Performance trend analysis

Dependencies:
- scikit-learn
- pandas
- numpy
"""

import numpy as np
from typing import Dict, List, Tuple, Any
from datetime import datetime, timedelta


class PerformancePredictor:
    """
    ML model for predicting student performance.
    
    This class uses various features including:
    - Attendance rate
    - Task completion rate
    - Test scores
    - Assignment grades
    """
    
    def __init__(self, model_path: str = None):
        """
        Initialize the performance predictor.
        
        Args:
            model_path: Path to pre-trained model (optional)
        """
        self.model_path = model_path
        self.feature_names = [
            'attendance_rate',
            'task_completion_rate',
            'average_score',
            'assignment_grade',
            'participation_score'
        ]
        self.model = None  # Would load pre-trained model here
    
    def predict_student_performance(
        self,
        student_id: int,
        student_features: Dict[str, float]
    ) -> Dict[str, Any]:
        """
        Predict student's future performance.
        
        Args:
            student_id: ID of the student
            student_features: Dictionary containing student metrics
                Example: {
                    'attendance_rate': 0.95,
                    'task_completion_rate': 0.85,
                    'average_score': 78.5,
                    'assignment_grade': 82.0,
                    'participation_score': 0.70
                }
        
        Returns:
            Dictionary containing:
            - predicted_grade: Expected grade (A-F)
            - performance_score: Score between 0-100
            - risk_level: 'high', 'medium', 'low'
            - recommendations: List of improvement suggestions
            - confidence: Model confidence (0.0-1.0)
        
        Example:
            >>> predictor = PerformancePredictor()
            >>> features = {
            ...     'attendance_rate': 0.92,
            ...     'task_completion_rate': 0.88,
            ...     'average_score': 75.5,
            ...     'assignment_grade': 80.0,
            ...     'participation_score': 0.65
            ... }
            >>> result = predictor.predict_student_performance(123, features)
            >>> print(result['predicted_grade'])
        """
        # Placeholder prediction
        performance_score = (
            student_features.get('attendance_rate', 0) * 20 +
            student_features.get('task_completion_rate', 0) * 20 +
            student_features.get('average_score', 0) / 5 +
            student_features.get('assignment_grade', 0) / 5 +
            student_features.get('participation_score', 0) * 20
        ) / 5
        
        # Determine grade
        if performance_score >= 90:
            grade = 'A'
            risk = 'low'
        elif performance_score >= 80:
            grade = 'B'
            risk = 'low'
        elif performance_score >= 70:
            grade = 'C'
            risk = 'medium'
        elif performance_score >= 60:
            grade = 'D'
            risk = 'high'
        else:
            grade = 'F'
            risk = 'high'
        
        # Generate recommendations
        recommendations = self._generate_recommendations(student_features, risk)
        
        return {
            'student_id': student_id,
            'predicted_grade': grade,
            'performance_score': round(performance_score, 2),
            'risk_level': risk,
            'recommendations': recommendations,
            'confidence': 0.87,
            'prediction_date': datetime.now().isoformat()
        }
    
    def _generate_recommendations(
        self,
        features: Dict[str, float],
        risk_level: str
    ) -> List[str]:
        """
        Generate improvement recommendations based on features.
        
        Args:
            features: Student feature dictionary
            risk_level: Risk level (high, medium, low)
        
        Returns:
            List of recommendations
        """
        recommendations = []
        
        if features.get('attendance_rate', 1.0) < 0.85:
            recommendations.append('Improve attendance rate - aim for 90%+')
        
        if features.get('task_completion_rate', 1.0) < 0.80:
            recommendations.append('Complete more assignments on time')
        
        if features.get('average_score', 100) < 70:
            recommendations.append('Consider tutoring sessions')
        
        if features.get('participation_score', 1.0) < 0.60:
            recommendations.append('Increase classroom participation')
        
        if risk_level == 'high':
            recommendations.append('Schedule meeting with academic advisor')
        
        return recommendations or ['Continue current efforts - performing well!']
    
    def get_cohort_statistics(
        self,
        students_features: List[Dict[str, float]]
    ) -> Dict[str, Any]:
        """
        Calculate aggregate statistics for a group of students.
        
        Args:
            students_features: List of student feature dictionaries
        
        Returns:
            Aggregate statistics
        """
        if not students_features:
            return {}
        
        avg_attendance = np.mean([f.get('attendance_rate', 0) for f in students_features])
        avg_completion = np.mean([f.get('task_completion_rate', 0) for f in students_features])
        avg_score = np.mean([f.get('average_score', 0) for f in students_features])
        
        return {
            'total_students': len(students_features),
            'average_attendance': round(avg_attendance, 3),
            'average_completion_rate': round(avg_completion, 3),
            'average_score': round(avg_score, 2),
            'high_risk_students': sum(1 for f in students_features 
                                      if f.get('average_score', 100) < 60),
            'statistics_date': datetime.now().isoformat()
        }
    
    def identify_at_risk_students(
        self,
        students_data: List[Dict[str, Any]],
        risk_threshold: float = 0.6
    ) -> List[Dict[str, Any]]:
        """
        Identify students who are at risk of poor performance.
        
        Args:
            students_data: List of student data dictionaries
            risk_threshold: Threshold for risk detection (0-1)
        
        Returns:
            List of at-risk students with intervention suggestions
        """
        at_risk = []
        
        for student in students_data:
            # Calculate risk score
            risk_score = (
                (1 - student.get('attendance_rate', 1)) * 0.3 +
                (1 - student.get('task_completion_rate', 1)) * 0.3 +
                (max(0, 60 - student.get('average_score', 100)) / 60) * 0.4
            )
            
            if risk_score > risk_threshold:
                at_risk.append({
                    'student_id': student.get('id'),
                    'student_name': student.get('name'),
                    'risk_score': round(risk_score, 3),
                    'critical_areas': self._identify_weak_areas(student),
                    'suggested_intervention': self._recommend_intervention(risk_score)
                })
        
        return sorted(at_risk, key=lambda x: x['risk_score'], reverse=True)
    
    def _identify_weak_areas(self, student: Dict[str, Any]) -> List[str]:
        """Identify weak areas for a student."""
        weak_areas = []
        
        if student.get('attendance_rate', 1) < 0.80:
            weak_areas.append('Attendance')
        if student.get('task_completion_rate', 1) < 0.75:
            weak_areas.append('Task Completion')
        if student.get('average_score', 100) < 70:
            weak_areas.append('Academic Performance')
        
        return weak_areas
    
    def _recommend_intervention(self, risk_score: float) -> str:
        """Recommend intervention based on risk score."""
        if risk_score > 0.8:
            return 'Urgent: Immediate tutoring and advisor meeting required'
        elif risk_score > 0.6:
            return 'Medium: Recommend tutoring sessions'
        else:
            return 'Low: Recommend monitoring and supportive measures'


def predict_student_performance(
    student_id: int,
    features: Dict[str, float]
) -> Dict[str, Any]:
    """
    Standalone function for performance prediction.
    
    Args:
        student_id: ID of the student
        features: Dictionary of student metrics
    
    Returns:
        Performance prediction result
    
    Example:
        >>> result = predict_student_performance(
        ...     123,
        ...     {
        ...         'attendance_rate': 0.92,
        ...         'task_completion_rate': 0.88,
        ...         'average_score': 78.5,
        ...         'assignment_grade': 82.0,
        ...         'participation_score': 0.70
        ...     }
        ... )
    """
    predictor = PerformancePredictor()
    return predictor.predict_student_performance(student_id, features)
