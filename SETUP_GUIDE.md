# QuickTask - Complete Setup Guide

This guide will walk you through setting up the complete QuickTask application step by step.

## Prerequisites Checklist

Before you begin, make sure you have:

- [ ] Node.js v18 or higher installed
- [ ] Python 3.8 or higher installed
- [ ] npm or yarn package manager
- [ ] A Supabase account (free tier is sufficient)
- [ ] Git installed (for cloning the repository)

## Step 1: Supabase Project Setup

1. Go to [supabase.com](https://supabase.com) and sign in or create an account

2. Create a new project:
   - Click "New Project"
   - Choose your organization
   - Enter a project name (e.g., "quicktask")
   - Create a strong database password (save this - you'll need it later)
   - Select a region close to you
   - Click "Create new project"

3. Wait for your project to finish setting up (this takes 1-2 minutes)

4. Get your project credentials:
   - Go to Project Settings (gear icon) > API
   - Copy your `Project URL` (e.g., https://xxxxx.supabase.co)
   - Copy your `anon public` key
   - Go to Project Settings > Database
   - Copy the connection string (URI format)

## Step 2: Clone and Setup Frontend

```bash
# Clone the repository
git clone <repository-url>
cd quicktask

# Install frontend dependencies
npm install

# The .env file should already exist with Supabase credentials
# If not, create it with:
# VITE_SUPABASE_URL=your_project_url
# VITE_SUPABASE_ANON_KEY=your_anon_key
```

## Step 3: Database Migration

The database schema has already been applied to your Supabase project. You can verify this by:

1. Go to your Supabase Dashboard
2. Click on "Table Editor"
3. You should see a "tasks" table

If the table doesn't exist, it will be automatically created when the application runs.

## Step 4: Setup Backend API

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and add your Supabase credentials:
# PORT=5000
# SUPABASE_URL=your_project_url
# SUPABASE_ANON_KEY=your_anon_key
```

## Step 5: Setup Python Analytics Service

```bash
# Navigate to analytics service directory
cd analytics-service

# Create virtual environment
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
# DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres

# Replace [YOUR-PASSWORD] with your database password from Step 1
# Replace [PROJECT-REF] with your project reference (from the connection string)
```

## Step 6: Running the Application

You need to run three services simultaneously. Open three terminal windows:

### Terminal 1: Frontend
```bash
npm run dev
```
Access at: http://localhost:5173

### Terminal 2: Backend API
```bash
cd backend
npm start
```
Access at: http://localhost:5000

### Terminal 3: Analytics Service
```bash
cd analytics-service
# Activate venv first
python app.py
```
Access at: http://localhost:5001

## Step 7: First Time Usage

1. Open your browser and go to http://localhost:5173

2. Register a new account:
   - Click "Sign up"
   - Enter your email and password (min 6 characters)
   - Click "Create Account"

3. After successful registration, you'll be redirected to sign in

4. Sign in with your credentials

5. You're now in the QuickTask dashboard!

## Testing the Application

### Create Your First Task

1. Click "Tasks" tab
2. Click "Add New Task"
3. Fill in the details:
   - Title: "Complete project documentation"
   - Description: "Write comprehensive README"
   - Priority: "High"
   - Status: "In Progress"
   - Due Date: Choose a date
4. Click "Create Task"

### Test Filtering and Sorting

1. Create a few more tasks with different priorities and statuses
2. Use the filters to view tasks by status or priority
3. Use the search box to find tasks by title
4. Change the sort order to see tasks organized differently

### View Analytics

1. Click "Dashboard" tab
2. See your task statistics
3. View the priority distribution chart
4. Check your completion rate

### Test Analytics Service

You can test the Python analytics service directly:

```bash
# Get user statistics (replace USER_ID with your user ID from Supabase)
curl http://localhost:5001/api/analytics/user-statistics/[USER_ID]

# Get productivity analysis for last 7 days
curl http://localhost:5001/api/analytics/productivity-analysis/[USER_ID]?days=7
```

To find your USER_ID:
1. Go to Supabase Dashboard
2. Click "Authentication" > "Users"
3. Copy your user's UUID

## Troubleshooting

### Port Already in Use

If you get "port already in use" errors:
- Frontend: Change port in vite.config.ts
- Backend: Change PORT in backend/.env
- Analytics: Change PORT in analytics-service/.env

### Database Connection Errors

- Double-check your DATABASE_URL format
- Ensure password is URL-encoded if it contains special characters
- Verify your database password from Supabase settings

### CORS Errors

- Make sure backend is running
- Check that CORS is enabled in backend/server.js
- Verify you're using the correct URLs in API calls

### Authentication Errors

- Clear browser localStorage
- Check Supabase project is active
- Verify SUPABASE_ANON_KEY is correct

### Python Service Errors

- Ensure virtual environment is activated
- Check all dependencies are installed: `pip list`
- Verify PostgreSQL connection string format

## Building for Production

### Frontend
```bash
npm run build
# Files will be in the dist/ directory
```

### Backend
```bash
cd backend
npm start
# Set NODE_ENV=production in .env
```

### Analytics Service
```bash
cd analytics-service
# For production, use a WSGI server like gunicorn:
pip install gunicorn
gunicorn -w 4 app:app
```

## Deployment Options

### Frontend
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

### Backend
- Heroku
- Railway
- Render
- DigitalOcean App Platform

### Analytics Service
- Heroku
- Railway
- Render
- PythonAnywhere

## Next Steps

- Add more tasks and explore the features
- Check out the analytics endpoints
- Customize the UI to match your preferences
- Deploy to production

## Getting Help

If you encounter issues:

1. Check the main README.md for detailed documentation
2. Review the error messages carefully
3. Check the browser console for frontend errors
4. Check terminal output for backend/analytics errors
5. Verify all environment variables are set correctly

## Success Checklist

- [ ] Supabase project created and configured
- [ ] Frontend running on http://localhost:5173
- [ ] Backend API running on http://localhost:5000
- [ ] Analytics service running on http://localhost:5001
- [ ] Can register and login
- [ ] Can create, read, update, and delete tasks
- [ ] Filters and search working
- [ ] Dashboard showing statistics
- [ ] Charts displaying correctly

Congratulations! You've successfully set up QuickTask!
