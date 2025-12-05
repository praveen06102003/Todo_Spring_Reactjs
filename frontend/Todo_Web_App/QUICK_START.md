# Todo Application - Quick Start Guide

## What Was Built

A complete Todo web application with:
- **3-Column Layout**: Todo | In Progress | Completed
- **Full CRUD Operations**: Create, Read, Update, Delete tasks
- **Clean UI**: Minimal design focused on usability
- **Service Layer**: Handles all Spring Boot backend communication

## File Structure Created

```
src/
├── components/
│   ├── CreateTodoForm.jsx/.css    ← Modal form for new tasks
│   ├── TodoCard.jsx/.css          ← Individual task display & edit
│   └── TodoColumn.jsx/.css        ← Status columns (Todo/In Progress/Completed)
├── services/
│   └── todoService.js             ← Spring Boot API integration
├── App.jsx                        ← Main application
├── App.css                        ← App styling
└── index.css                      ← Global styling
```

## Quick Commands

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Backend Integration

The app expects your Spring Boot backend at: **http://localhost:8080**

### Required Endpoints

Your Spring Boot API should have these endpoints:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/todos | Get all todos |
| POST | /api/todos | Create new todo |
| PUT | /api/todos/{id} | Update todo |
| DELETE | /api/todos/{id} | Delete todo |
| PATCH | /api/todos/{id}/status | Update todo status |

### Expected Todo Object

```json
{
  "id": 1,
  "title": "Task title",
  "description": "Optional description",
  "status": "TODO"
}
```

Valid statuses: `TODO`, `IN_PROGRESS`, `COMPLETED`

## Features

✅ **Create Todo** - Click "+ Create Todo" button → Fill form → Submit
✅ **Start Task** - Click "Start" button to move from Todo → In Progress
✅ **Complete Task** - Click "Complete" button to move to Completed
✅ **Edit Task** - Click "Edit" → Modify → Save
✅ **Delete Task** - Click "Delete" → Confirm
✅ **Task Counter** - Each column shows number of tasks
✅ **Empty States** - Clear messaging when columns are empty

## Key Components

### CreateTodoForm
- Modal dialog that opens/closes
- Validates title is not empty
- Supports title + description
- Cancellable

### TodoCard
- Displays task details
- Inline editing mode
- Status-aware buttons:
  - Todo card: Shows "Start" button
  - In Progress card: Shows "Complete" button
  - Completed card: No status buttons
- Edit & Delete buttons on all cards

### TodoColumn
- Groups tasks by status
- Shows task count
- Scrollable container
- Empty state messaging

### todoService
- Centralized API communication
- Error handling & logging
- All CRUD methods
- Automatic response parsing

## Troubleshooting

**"Failed to load todos" message?**
- Ensure Spring Boot backend is running on http://localhost:8080
- Check that CORS is enabled in your backend
- Verify API endpoints match the expected paths

**Tasks not persisting?**
- Check browser console for API errors
- Verify backend is receiving requests
- Ensure todo objects have required fields (id, title, status)

**Form not submitting?**
- Title field is required (cannot be empty)
- Check browser console for validation errors

## Customization

### Change Backend URL
Edit `src/services/todoService.js`:
```javascript
const API_BASE_URL = 'http://your-url:port/api/todos';
```

### Change Colors
Edit the CSS files in `src/components/`:
- Primary green: `#4CAF50` → Change to your color
- Delete red: `#f44336` → Change to your color

### Adjust Layout
Edit `src/App.css`:
- Column width: `min-width: 300px;`
- Gap between columns: `gap: 1.5rem;`

## Notes

- No external UI libraries (pure CSS)
- Responsive design for mobile/tablet
- Error messages displayed in banner
- Confirm dialog before deletion
- Auto-save on form submission
- Clean, professional design

## Next Steps

1. Start the React dev server: `npm run dev`
2. Verify Spring Boot backend is running on port 8080
3. Navigate to http://localhost:5173
4. Test creating/editing/deleting todos
5. Check browser console for any errors

Enjoy your Todo App! 🎉
