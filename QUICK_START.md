# QuickTask - Quick Start Guide

## One-Line Summary
A full-stack task management app with React, Node.js, Python analytics, and Supabase.

## Quick Commands

### Frontend
```bash
npm install          # Install dependencies
npm run dev          # Start dev server (http://localhost:5173)
npm run build        # Build for production
npm run typecheck    # Check TypeScript errors
```

### Backend API
```bash
cd backend
npm install          # Install dependencies
npm start            # Start server (http://localhost:5000)
```

### Python Analytics
```bash
cd analytics-service
python -m venv venv                    # Create virtual environment
source venv/bin/activate               # Activate (macOS/Linux)
# OR
venv\Scripts\activate                  # Activate (Windows)
pip install -r requirements.txt        # Install dependencies
python app.py                          # Start server (http://localhost:5001)
```

## Environment Setup

### Frontend `.env`
```env
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### Backend `backend/.env`
```env
PORT=5000
SUPABASE_URL=your_project_url
SUPABASE_ANON_KEY=your_anon_key
```

### Analytics `analytics-service/.env`
```env
PORT=5001
DATABASE_URL=postgresql://postgres:[password]@db.[ref].supabase.co:5432/postgres
```

## First Run Checklist

1. ✅ Have Node.js v18+ and Python 3.8+ installed
2. ✅ Create Supabase account and project
3. ✅ Copy `.env.example` to `.env` in all directories
4. ✅ Add Supabase credentials to `.env` files
5. ✅ Run `npm install` in root and backend
6. ✅ Run `pip install -r requirements.txt` in analytics-service
7. ✅ Start all three services
8. ✅ Open http://localhost:5173 and register

## Tech Stack at a Glance

| Layer | Technology |
|-------|-----------|
| Frontend | React + TypeScript + Tailwind + Vite |
| Backend | Node.js + Express + Supabase Client |
| Analytics | Python + Flask + psycopg2 |
| Database | Supabase (PostgreSQL) |
| Charts | Recharts |
| Auth | Supabase Auth (JWT) |

## Key Features

- ✅ User authentication (register/login/logout)
- ✅ Full CRUD for tasks
- ✅ Filter by status & priority
- ✅ Search & sort tasks
- ✅ Dashboard with charts
- ✅ Analytics endpoints
- ✅ Responsive design
- ✅ Row Level Security

## Common Issues & Fixes

**Port in use?**
```bash
# Change PORT in respective .env file
```

**Database connection error?**
```bash
# Verify DATABASE_URL format
# Check Supabase project is active
# Ensure password is correct
```

**Auth errors?**
```bash
# Check SUPABASE_ANON_KEY is correct
# Clear browser localStorage
# Verify Supabase project settings
```

**Python module errors?**
```bash
# Ensure virtual environment is activated
pip list  # Check installed packages
```

## API Quick Reference

### Auth
```bash
POST /api/auth/register    # Register
POST /api/auth/login       # Login
POST /api/auth/logout      # Logout
```

### Tasks (Auth Required)
```bash
GET    /api/tasks          # List all
GET    /api/tasks/:id      # Get one
POST   /api/tasks          # Create
PUT    /api/tasks/:id      # Update
DELETE /api/tasks/:id      # Delete
GET    /api/tasks/stats/dashboard  # Stats
```

### Analytics
```bash
GET /api/analytics/user-statistics/:user_id
GET /api/analytics/productivity-analysis/:user_id?days=7
```

## Testing the API

Use the included Postman collection:
```
QuickTask-API.postman_collection.json
```

Or use curl:
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

## Project Structure
```
quicktask/
├── src/              # React frontend
├── backend/          # Node.js API
├── analytics-service/# Python Flask
├── README.md         # Full documentation
├── SETUP_GUIDE.md    # Detailed setup
└── PROJECT_SUMMARY.md# Project overview
```

## Need More Help?

- **Full Setup**: See `SETUP_GUIDE.md`
- **Documentation**: See `README.md`
- **Project Overview**: See `PROJECT_SUMMARY.md`
- **API Testing**: Import `QuickTask-API.postman_collection.json`

## Deploy to Production

**Frontend**: Vercel, Netlify
```bash
npm run build
# Deploy dist/ folder
```

**Backend**: Heroku, Railway, Render
```bash
# Set environment variables
# Deploy backend/ folder
```

**Analytics**: Heroku, Railway
```bash
# Set environment variables
# Deploy analytics-service/ folder
```

---

**Ready to start?** Run the commands above and open http://localhost:5173
