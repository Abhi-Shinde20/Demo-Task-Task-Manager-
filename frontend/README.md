# Task Manager Frontend

Simple HTML/CSS frontend for the Task Manager application.

## Features

- Clean, responsive design
- Full CRUD operations using localStorage
- Task form with validation
- Task list with edit/delete functionality
- Mobile-friendly layout

## Files

- `index.html` - Main HTML file with task form and list
- `styles.css` - CSS styling for the application
- `script.js` - JavaScript for CRUD functionality

## How to Use

1. Open `index.html` in any web browser
2. Add tasks using the form:
   - Enter a title (required)
   - Add optional description
   - Select status (pending, in progress, completed)
   - Select priority (low, medium, high)
3. Click "Add Task" to save
4. View tasks in the list below
5. Edit tasks by clicking "Edit" button
6. Delete tasks by clicking "Delete" button

## Local Testing

No server required. Simply open `index.html` in your browser.

## Deployment

This static frontend can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

## Future Enhancements

To connect with the Django backend:
1. Replace localStorage operations with API calls to `/api/tasks/`
2. Update the form submission to use `fetch` or `axios`
3. Modify task loading to fetch from API
4. Add error handling for API failures

## Testing

1. Add a new task
2. Verify it appears in the list
3. Edit the task
4. Verify changes are reflected
5. Delete the task
6. Verify it's removed from the list