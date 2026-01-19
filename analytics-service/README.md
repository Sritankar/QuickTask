# QuickTask Analytics Service

Python Flask microservice for analytics and productivity insights.

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
```

2. Activate virtual environment:
```bash
# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file:
```bash
cp .env.example .env
```

5. Configure environment variables in `.env`:
```
PORT=5001
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
```

To get your database URL:
- Go to your Supabase project dashboard
- Navigate to Project Settings > Database
- Copy the Connection String (URI format)
- Replace `[YOUR-PASSWORD]` with your database password

6. Start the server:
```bash
python app.py
```

The service will run on `http://localhost:5001`

## API Endpoints

### User Statistics
`GET /api/analytics/user-statistics/:user_id`

Returns comprehensive statistics for a user including:
- Total tasks
- Completed, todo, and in-progress counts
- Overdue tasks
- Completion rate
- Priority breakdown

### Productivity Analysis
`GET /api/analytics/productivity-analysis/:user_id?days=7`

Returns productivity trends over a specified time period including:
- Total tasks created and completed
- Average completion per day
- Productivity score
- Daily completion trends
- Daily creation trends

Query parameters:
- `days` (optional): Number of days to analyze (default: 7, max: 365)

## Database Connection

This service connects directly to the Supabase PostgreSQL database to perform analytics queries. Make sure your database connection string is correctly configured.
