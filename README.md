# QuickTask - Personal Task Management Application

A full-stack task management application built with React, Node.js, Python, and Supabase. QuickTask allows users to efficiently manage their daily tasks with powerful analytics capabilities.

![QuickTask](https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200)

## Features

### Core Functionality
- **User Authentication**: Secure registration and login with JWT tokens
- **Task Management**: Full CRUD operations for tasks
- **Task Organization**: Filter by status and priority, search by title, sort by multiple criteria
- **Dashboard Analytics**: Visual statistics with charts and graphs
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### Task Features
- Title and description
- Priority levels (Low, Medium, High)
- Status tracking (Todo, In Progress, Completed)
- Due date management
- Real-time updates

### Analytics
- Task completion rate
- Priority distribution visualization
- Status overview with pie charts
- Productivity trends (Python microservice)
- User statistics endpoint

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Lucide React** for icons
- **Vite** for build tooling
- **Supabase Client** for authentication and database

### Backend API
- **Node.js** with Express.js
- **Supabase** (PostgreSQL) for database
- **JWT** for authentication
- **Express Validator** for input validation
- **CORS** enabled

### Analytics Service
- **Python 3.x** with Flask
- **PostgreSQL** database connection via psycopg2
- **Flask-CORS** for cross-origin requests

### Database
- **Supabase (PostgreSQL)** with Row Level Security (RLS)

## Prerequisites

- Node.js (v18 or higher)
- Python (v3.8 or higher)
- npm or yarn
- Supabase account

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd quicktask
```

### 2. Frontend Setup

```bash
# Install dependencies
npm install

# Create .env file (already exists)
# Make sure it contains:
# VITE_SUPABASE_URL=your_supabase_url
# VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 3. Backend API Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and add:
# PORT=5000
# SUPABASE_URL=your_supabase_url
# SUPABASE_ANON_KEY=your_supabase_anon_key

# Start the server
npm start
```

The backend API will be available at `http://localhost:5000`

### 4. Python Analytics Service Setup

```bash
cd analytics-service

# Create a virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Edit .env and add:
# PORT=5001
# DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.tacsywpfttgmbwixwgbz.supabase.co:5432/postgres
# Note: Get your database password from Supabase project settings

# Start the Flask server
python app.py
```

The analytics service will be available at `http://localhost:5001`

### 5. Database Setup

The database schema is automatically set up using Supabase migrations. The following table is created:

**tasks**
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key to auth.users)
- `title` (Text, Required)
- `description` (Text)
- `priority` (Text: 'Low', 'Medium', 'High')
- `status` (Text: 'Todo', 'In Progress', 'Completed')
- `due_date` (Timestamp with timezone)
- `created_at` (Timestamp with timezone)
- `updated_at` (Timestamp with timezone)

Row Level Security (RLS) policies ensure users can only access their own tasks.

## API Documentation

### Backend API Endpoints

#### Authentication

**POST /api/auth/register**
- Register a new user
- Body: `{ "email": "user@example.com", "password": "password123" }`
- Response: User object and session token

**POST /api/auth/login**
- Login existing user
- Body: `{ "email": "user@example.com", "password": "password123" }`
- Response: User object and session token

**POST /api/auth/logout**
- Logout current user
- Headers: `Authorization: Bearer <token>`

#### Tasks

**GET /api/tasks**
- Get all tasks for authenticated user
- Headers: `Authorization: Bearer <token>`
- Query params: `status`, `priority`, `search`, `sortBy`, `sortOrder`
- Response: Array of task objects

**GET /api/tasks/:id**
- Get single task by ID
- Headers: `Authorization: Bearer <token>`
- Response: Task object

**POST /api/tasks**
- Create new task
- Headers: `Authorization: Bearer <token>`
- Body: `{ "title": "Task title", "description": "Description", "priority": "Medium", "status": "Todo", "due_date": "2024-12-31" }`
- Response: Created task object

**PUT /api/tasks/:id**
- Update existing task
- Headers: `Authorization: Bearer <token>`
- Body: Any task fields to update
- Response: Updated task object

**DELETE /api/tasks/:id**
- Delete task
- Headers: `Authorization: Bearer <token>`
- Response: Success message

**GET /api/tasks/stats/dashboard**
- Get dashboard statistics
- Headers: `Authorization: Bearer <token>`
- Response: Statistics object with counts and percentages

### Analytics Service Endpoints

**GET /api/analytics/user-statistics/:user_id**
- Get comprehensive user statistics
- Response:
```json
{
  "user_id": "uuid",
  "total_tasks": 50,
  "completed_tasks": 30,
  "todo_tasks": 10,
  "in_progress_tasks": 10,
  "overdue_tasks": 5,
  "completion_rate": 60.0,
  "priority_breakdown": {
    "high": 15,
    "medium": 20,
    "low": 15
  }
}
```

**GET /api/analytics/productivity-analysis/:user_id?days=7**
- Get productivity analysis over time period
- Query params: `days` (default: 7, max: 365)
- Response:
```json
{
  "user_id": "uuid",
  "analysis_period_days": 7,
  "start_date": "2024-01-10T00:00:00",
  "end_date": "2024-01-17T00:00:00",
  "total_tasks_created": 20,
  "total_tasks_completed": 15,
  "average_completion_per_day": 2.14,
  "productivity_score": 75.0,
  "daily_completion_trend": [...],
  "daily_creation_trend": [...]
}
```

## Environment Variables

### Frontend (.env)
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Backend (backend/.env)
```
PORT=5000
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Analytics Service (analytics-service/.env)
```
PORT=5001
DATABASE_URL=postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres
```

## Project Structure

```
quicktask/
├── src/                          # Frontend React application
│   ├── components/               # React components
│   │   ├── Dashboard.tsx         # Dashboard with charts
│   │   ├── TaskList.tsx          # Task list with filters
│   │   └── TaskModal.tsx         # Task create/edit modal
│   ├── contexts/                 # React contexts
│   │   └── AuthContext.tsx       # Authentication context
│   ├── pages/                    # Page components
│   │   ├── Login.tsx             # Login page
│   │   └── Register.tsx          # Registration page
│   ├── types/                    # TypeScript types
│   │   └── task.ts               # Task interfaces
│   ├── config/                   # Configuration
│   │   └── supabase.ts           # Supabase client setup
│   ├── App.tsx                   # Main app component
│   └── main.tsx                  # App entry point
├── backend/                      # Node.js Express API
│   ├── config/                   # Configuration files
│   │   └── supabase.js           # Supabase client
│   ├── middleware/               # Express middleware
│   │   └── auth.js               # JWT authentication
│   ├── routes/                   # API routes
│   │   ├── auth.js               # Auth endpoints
│   │   └── tasks.js              # Task endpoints
│   ├── server.js                 # Express server
│   ├── package.json              # Dependencies
│   └── .env                      # Environment variables
├── analytics-service/            # Python Flask analytics
│   ├── app.py                    # Flask application
│   ├── requirements.txt          # Python dependencies
│   └── .env                      # Environment variables
├── package.json                  # Frontend dependencies
├── tailwind.config.js            # Tailwind configuration
├── vite.config.ts                # Vite configuration
└── README.md                     # This file
```

## Usage Guide

### Getting Started

1. **Register an Account**: Click "Sign up" and create an account with your email and password
2. **Login**: Sign in with your credentials
3. **Create Tasks**: Click "Add New Task" to create your first task
4. **Manage Tasks**: Edit, delete, or update task status directly from the task list
5. **View Analytics**: Switch to the Dashboard tab to see your task statistics and charts

### Task Management

- **Create**: Click "Add New Task" button and fill in the details
- **Edit**: Click the edit icon on any task card
- **Delete**: Click the trash icon to remove a task
- **Filter**: Use the status and priority dropdowns to filter tasks
- **Search**: Type in the search box to find tasks by title
- **Sort**: Change the sort order by due date, priority, or creation date

### Dashboard Features

- View total task count
- See completion rate percentage
- Analyze priority distribution with bar charts
- Track status overview with pie charts

## Screenshots

The application includes:
- Clean, modern authentication pages
- Intuitive task management interface
- Beautiful data visualizations
- Responsive design for all screen sizes

## Known Limitations

- Email confirmation is disabled by default in Supabase Auth
- Analytics service requires manual database URL configuration
- No real-time collaboration features
- Date picker is browser-dependent

## Future Enhancements

- Task due date reminders
- Email notifications
- Task categories/tags
- Team collaboration features
- Dark mode
- Export tasks to CSV/PDF
- Mobile applications

## Development

### Build for Production

```bash
# Frontend
npm run build

# Backend
cd backend
npm start

# Analytics
cd analytics-service
python app.py
```

### Type Checking

```bash
npm run typecheck
```

### Linting

```bash
npm run lint
```

## Troubleshooting

### Common Issues

**Frontend not connecting to backend:**
- Ensure backend is running on port 5000
- Check CORS settings in backend/server.js

**Database connection errors:**
- Verify Supabase credentials in .env files
- Check RLS policies are correctly set up
- Ensure user is authenticated

**Python analytics service errors:**
- Verify DATABASE_URL is correctly formatted
- Check PostgreSQL connection string includes correct password
- Ensure psycopg2 is installed

## License

This project is created as a technical assessment and is available for educational purposes.

## Support

For questions or issues, please open an issue in the GitHub repository.

---

Built with React, Node.js, Python, and Supabase
