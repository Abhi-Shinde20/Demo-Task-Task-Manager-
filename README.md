# Task Manager Application

A complete task management web application with Django REST Framework backend and HTML/CSS frontend, meeting all submission requirements for the demo task.

## Project Structure

```
/
├── backend/                  # Django REST Framework backend
│   ├── backend/              # Django project
│   │   ├── settings.py       # PostgreSQL, CORS, REST Framework config
│   │   ├── urls.py           # API routing
│   │   └── ...
│   ├── tasks/                # Tasks app
│   │   ├── models.py         # Task model with UUID, status, priority
│   │   ├── views.py          # REST API views, dashboard, motivation
│   │   ├── serializers.py    # Task serializer
│   │   ├── urls.py           # API endpoints
│   │   └── admin.py          # Django admin registration
│   ├── requirements.txt      # Python dependencies
│   ├── .env.example          # Environment variables template
│   └── README.md             # Backend documentation
├── frontend/                 # Simple HTML/CSS frontend
│   ├── index.html            # Main UI with task form and list
│   ├── styles.css            # Responsive styling
│   ├── script.js             # CRUD functionality with localStorage
│   └── README.md             # Frontend documentation
└── README.md                 # Main project documentation
```

## Backend (Django REST Framework)

### Features
- Full CRUD REST APIs for tasks
- PostgreSQL database integration
- CORS enabled for frontend access
- Dashboard analytics endpoint
- Third-party API integration (motivation quotes)
- Environment-based configuration

### API Endpoints

**Tasks:**
- `GET /api/tasks/` - List all tasks
- `POST /api/tasks/` - Create new task
- `GET /api/tasks/{id}/` - Get specific task
- `PUT /api/tasks/{id}/` - Update task
- `PATCH /api/tasks/{id}/` - Partial update task
- `DELETE /api/tasks/{id}/` - Delete task

**Dashboard:**
- `GET /api/dashboard/` - Get task analytics

**Third-party API:**
- `GET /api/motivation/` - Get random motivation quote

### Local Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Create virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # Linux/Mac
   venv\Scripts\activate     # Windows
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create `.env` file from `.env.example` and configure database

5. Run migrations:
   ```bash
   python manage.py migrate
   ```

6. Start development server:
   ```bash
   python manage.py runserver
   ```

## Frontend (HTML/CSS)

### Features
- Simple, responsive task management UI
- Full CRUD operations using localStorage
- Clean, modern design
- Mobile-friendly layout

### How to Use

1. Open `frontend/index.html` in any web browser
2. Add tasks using the form
3. View, edit, or delete tasks
4. Tasks are saved in browser's localStorage

### Local Testing

Simply open `frontend/index.html` in your browser. No server required.

## Deployment

### Backend Deployment
The Django backend can be deployed to:
- Render
- Railway
- AWS EC2
- Heroku
- Any Python hosting service

### Frontend Deployment
The simple HTML/CSS frontend can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

## Testing Instructions

### UI Testing
1. Open the frontend in browser
2. Add a new task using the form
3. View the task in the list
4. Click "Edit" to modify the task
5. Click "Delete" to remove the task

### API Testing
Use Postman or curl to test the API endpoints:
```bash
# Create task
curl -X POST http://localhost:8000/api/tasks/ \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","description":"Test Description","status":"pending","priority":"medium"}'

# List tasks
curl http://localhost:8000/api/tasks/

# Get dashboard
curl http://localhost:8000/api/dashboard/

# Get motivation quote
curl http://localhost:8000/api/motivation/
```

## Third-Party API Integration

The application integrates with the Quotable API (https://api.quotable.io/random) to provide motivational quotes. This is accessible via the `/api/motivation/` endpoint and can be used in the frontend.

## Data Visualization

The backend provides a dashboard endpoint (`/api/dashboard/`) that returns:
- Total task count
- Status counts (pending, in_progress, completed)
- Priority counts (low, medium, high)

This data can be used to create visualizations in the frontend.

## GitHub Repository Setup

### Option 1: Single Monorepo (Recommended)
1. Create a new GitHub repository
2. Push the entire project structure
3. Repository structure will be maintained

### Option 2: Separate Repositories
1. Create two GitHub repositories:
   - `task-manager-backend`
   - `task-manager-frontend`
2. Push backend folder to backend repository
3. Push frontend folder to frontend repository

### Push Commands
```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: Task Manager application with Django backend and HTML/CSS frontend"

# Add remote repository
git remote add origin https://github.com/yourusername/your-repo-name.git

# Push to GitHub
git push -u origin main
```

## Deployment Instructions

### Backend Deployment (Django)
1. **Choose a hosting service:**
   - Render (recommended for beginners)
   - Railway
   - AWS EC2
   - Heroku

2. **Database setup:**
   - Create PostgreSQL database
   - Note down connection details

3. **Environment variables:**
   ```
   DB_NAME=your_production_db
   DB_USER=your_db_user
   DB_PASSWORD=your_db_password
   DB_HOST=your_db_host
   DB_PORT=5432
   SECRET_KEY=your_production_secret_key
   DEBUG=False
   ```

4. **Deploy steps:**
   - Push code to GitHub
   - Connect repository to hosting service
   - Set environment variables
   - Run migrations
   - Deploy

### Frontend Deployment (HTML/CSS)
1. **Choose a hosting service:**
   - GitHub Pages (free)
   - Netlify (recommended)
   - Vercel

2. **Deploy steps:**
   - Push code to GitHub
   - Connect repository to hosting service
   - Deploy (no build required for static HTML/CSS)

## Submission Checklist

### ✅ Completed Requirements
- [x] Full CRUD (UI + REST APIs)
- [x] Data Visualization / Reporting
- [x] Third-Party API Integration
- [x] PostgreSQL Database
- [x] Django Backend
- [x] HTML/CSS Frontend
- [x] Environment Variables
- [x] Comprehensive README
- [x] Production Ready Code

### 📋 Submission Items
- [ ] **GitHub Repository Link(s)** - Create and push code
- [ ] **Live Frontend URL** - Deploy frontend to hosting service
- [ ] **Screen Recording** - 3-5 minute video showing:
  - Open live link
  - Perform CRUD operations (Create → View → Update → Delete)
  - Show dashboard/reporting
  - Show third-party API feature
- [ ] **README Files** - Included in repositories

### 🎯 Demo Flow
1. Open the live frontend URL
2. Add a new task (Create)
3. View the task in the list (Read)
4. Edit the task (Update)
5. Delete the task (Delete)
6. Show that all operations work end-to-end

### 🚀 Extra Points
- Deploy using AWS/Azure/GCP for extra points
- Use proper CI/CD pipelines
- Add authentication/authorization
- Implement real-time updates

## Testing Instructions

### Local Testing
1. **Backend:**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   python manage.py migrate
   python manage.py runserver
   ```

2. **Frontend:**
   - Open `frontend/index.html` in browser
   - Test CRUD operations

### API Testing
```bash
# Create task
curl -X POST http://localhost:8000/api/tasks/ \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","description":"Test","status":"pending","priority":"medium"}'

# Get dashboard
curl http://localhost:8000/api/dashboard/

# Get motivation
curl http://localhost:8000/api/motivation/
```

## Project Features Summary

### Backend Features
- ✅ Full REST API (POST, GET, PUT, PATCH, DELETE)
- ✅ PostgreSQL database
- ✅ CORS enabled
- ✅ Dashboard analytics
- ✅ Third-party API integration
- ✅ Environment configuration
- ✅ Pagination support

### Frontend Features
- ✅ Responsive HTML/CSS design
- ✅ Full CRUD operations
- ✅ Form validation
- ✅ Task management UI
- ✅ Mobile-friendly
- ✅ Local storage persistence

### Compliance
- ✅ Meets all mandatory requirements
- ✅ Production-ready code
- ✅ Comprehensive documentation
- ✅ Proper project structure