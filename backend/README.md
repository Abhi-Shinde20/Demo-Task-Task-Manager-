# Task Manager Backend

Django REST Framework backend for the Task Manager application.

## Tech Stack

- Django 6.0.1
- Django REST Framework 3.16.1
- PostgreSQL
- Psycopg2-binary for PostgreSQL integration
- Django CORS Headers
- Python Dotenv for environment variables
- Requests for third-party API integration

## Features

- Full CRUD REST APIs for tasks
- PostgreSQL database integration
- CORS enabled for frontend access
- Dashboard analytics endpoint
- Third-party API integration (motivation quotes)
- Environment-based configuration
- Pagination support
- Input validation

## API Endpoints

### Tasks
- `GET /api/tasks/` - List all tasks
- `POST /api/tasks/` - Create new task
- `GET /api/tasks/{id}/` - Get specific task
- `PUT /api/tasks/{id}/` - Update task
- `PATCH /api/tasks/{id}/` - Partial update task
- `DELETE /api/tasks/{id}/` - Delete task

### Dashboard
- `GET /api/dashboard/` - Get task analytics

### Third-party API
- `GET /api/motivation/` - Get random motivation quote

## Local Setup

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

4. Create `.env` file from `.env.example`:
   ```
   DB_NAME=task_manager_db
   DB_USER=postgres
   DB_PASSWORD=postgres
   DB_HOST=localhost
   DB_PORT=5432
   SECRET_KEY=your-secret-key-here
   DEBUG=True
   ```

5. Run migrations:
   ```bash
   python manage.py migrate
   ```

6. Start development server:
   ```bash
   python manage.py runserver
   ```

## Environment Variables

- `DB_NAME`: PostgreSQL database name
- `DB_USER`: PostgreSQL username
- `DB_PASSWORD`: PostgreSQL password
- `DB_HOST`: PostgreSQL host
- `DB_PORT`: PostgreSQL port
- `SECRET_KEY`: Django secret key
- `DEBUG`: Debug mode (True/False)

## Models

### Task
- `id`: UUID (primary key)
- `title`: String (required)
- `description`: Text (optional)
- `status`: String (pending, in_progress, completed)
- `priority`: String (low, medium, high)
- `created_at`: DateTime (auto)
- `updated_at`: DateTime (auto)

## Testing

### API Testing with curl

Create a task:
```bash
curl -X POST http://localhost:8000/api/tasks/ \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","description":"Test Description","status":"pending","priority":"medium"}'
```

List tasks:
```bash
curl http://localhost:8000/api/tasks/
```

Get dashboard:
```bash
curl http://localhost:8000/api/dashboard/
```

Get motivation quote:
```bash
curl http://localhost:8000/api/motivation/
```

## Deployment

### Requirements
- Python 3.8+
- PostgreSQL database
- Hosting service (Render, Railway, AWS, etc.)

### Deployment Steps
1. Create PostgreSQL database
2. Set environment variables
3. Run migrations
4. Deploy code to hosting service
5. Update frontend API URL

### Environment Variables for Production
```
DB_NAME=your_production_db
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_HOST=your_db_host
DB_PORT=5432
SECRET_KEY=your_production_secret_key
DEBUG=False
```

## Third-Party API Integration

The application integrates with the Quotable API (https://api.quotable.io/random) to provide motivational quotes. This endpoint is accessible at `/api/motivation/` and returns:
```json
{
  "quote": "Stay motivated and keep going!",
  "author": "Unknown"
}
```

## Data Visualization

The dashboard endpoint (`/api/dashboard/`) provides analytics data:
```json
{
  "total_tasks": 10,
  "status_counts": {
    "pending": 3,
    "in_progress": 4,
    "completed": 3
  },
  "priority_counts": {
    "low": 2,
    "medium": 5,
    "high": 3
  }
}
```

This data can be used by the frontend to create charts and visualizations.