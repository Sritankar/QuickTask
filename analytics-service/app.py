from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
import os
import psycopg2
from psycopg2.extras import RealDictCursor
from datetime import datetime, timedelta

load_dotenv()

app = Flask(__name__)
CORS(app)

DATABASE_URL = os.getenv('DATABASE_URL')

def get_db_connection():
    conn = psycopg2.connect(DATABASE_URL, cursor_factory=RealDictCursor)
    return conn

@app.route('/')
def index():
    return jsonify({'message': 'QuickTask Analytics Service is running'})

@app.route('/api/analytics/user-statistics/<user_id>', methods=['GET'])
def user_statistics(user_id):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute('''
            SELECT
                COUNT(*) as total_tasks,
                COUNT(CASE WHEN status = 'Completed' THEN 1 END) as completed_tasks,
                COUNT(CASE WHEN status = 'Todo' THEN 1 END) as todo_tasks,
                COUNT(CASE WHEN status = 'In Progress' THEN 1 END) as in_progress_tasks,
                COUNT(CASE WHEN priority = 'High' THEN 1 END) as high_priority_tasks,
                COUNT(CASE WHEN priority = 'Medium' THEN 1 END) as medium_priority_tasks,
                COUNT(CASE WHEN priority = 'Low' THEN 1 END) as low_priority_tasks,
                COUNT(CASE WHEN due_date < NOW() AND status != 'Completed' THEN 1 END) as overdue_tasks
            FROM tasks
            WHERE user_id = %s
        ''', (user_id,))

        stats = cursor.fetchone()

        completion_rate = 0
        if stats['total_tasks'] > 0:
            completion_rate = round((stats['completed_tasks'] / stats['total_tasks']) * 100, 2)

        result = {
            'user_id': user_id,
            'total_tasks': stats['total_tasks'],
            'completed_tasks': stats['completed_tasks'],
            'todo_tasks': stats['todo_tasks'],
            'in_progress_tasks': stats['in_progress_tasks'],
            'overdue_tasks': stats['overdue_tasks'],
            'completion_rate': completion_rate,
            'priority_breakdown': {
                'high': stats['high_priority_tasks'],
                'medium': stats['medium_priority_tasks'],
                'low': stats['low_priority_tasks']
            }
        }

        cursor.close()
        conn.close()

        return jsonify(result)

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/analytics/productivity-analysis/<user_id>', methods=['GET'])
def productivity_analysis(user_id):
    try:
        days = request.args.get('days', default=7, type=int)

        if days < 1 or days > 365:
            return jsonify({'error': 'Days must be between 1 and 365'}), 400

        conn = get_db_connection()
        cursor = conn.cursor()

        start_date = datetime.now() - timedelta(days=days)

        cursor.execute('''
            SELECT
                DATE(updated_at) as date,
                COUNT(CASE WHEN status = 'Completed' THEN 1 END) as tasks_completed
            FROM tasks
            WHERE user_id = %s
                AND updated_at >= %s
                AND status = 'Completed'
            GROUP BY DATE(updated_at)
            ORDER BY date DESC
        ''', (user_id, start_date))

        daily_completion = cursor.fetchall()

        cursor.execute('''
            SELECT
                COUNT(*) as total_tasks_created,
                COUNT(CASE WHEN status = 'Completed' THEN 1 END) as total_tasks_completed
            FROM tasks
            WHERE user_id = %s AND created_at >= %s
        ''', (user_id, start_date))

        period_stats = cursor.fetchone()

        cursor.execute('''
            SELECT
                DATE(created_at) as date,
                COUNT(*) as tasks_created
            FROM tasks
            WHERE user_id = %s AND created_at >= %s
            GROUP BY DATE(created_at)
            ORDER BY date DESC
        ''', (user_id, start_date))

        daily_creation = cursor.fetchall()

        avg_completion_per_day = 0
        if daily_completion:
            total_completed = sum(day['tasks_completed'] for day in daily_completion)
            avg_completion_per_day = round(total_completed / days, 2)

        productivity_score = 0
        if period_stats['total_tasks_created'] > 0:
            productivity_score = round(
                (period_stats['total_tasks_completed'] / period_stats['total_tasks_created']) * 100,
                2
            )

        result = {
            'user_id': user_id,
            'analysis_period_days': days,
            'start_date': start_date.isoformat(),
            'end_date': datetime.now().isoformat(),
            'total_tasks_created': period_stats['total_tasks_created'],
            'total_tasks_completed': period_stats['total_tasks_completed'],
            'average_completion_per_day': avg_completion_per_day,
            'productivity_score': productivity_score,
            'daily_completion_trend': [
                {
                    'date': str(day['date']),
                    'tasks_completed': day['tasks_completed']
                }
                for day in daily_completion
            ],
            'daily_creation_trend': [
                {
                    'date': str(day['date']),
                    'tasks_created': day['tasks_created']
                }
                for day in daily_creation
            ]
        }

        cursor.close()
        conn.close()

        return jsonify(result)

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5001))
    app.run(debug=True, host='0.0.0.0', port=port)
