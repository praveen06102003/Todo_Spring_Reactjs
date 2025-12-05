# Todo Web Application

A clean and minimal Todo application built with React + Vite that interacts with a Spring Boot backend.

## Features

- ✅ Three-column layout: Todo, In Progress, and Completed
- ✅ Create new tasks with a simple form
- ✅ Edit existing tasks
- ✅ Delete tasks
- ✅ Move tasks between statuses
- ✅ Task counter for each column
- ✅ Clean and minimal UI

## Project Structure

```
src/
├── components/
│   ├── CreateTodoForm.jsx      # Modal form for creating new todos
│   ├── CreateTodoForm.css
│   ├── TodoCard.jsx            # Individual task card component
│   ├── TodoCard.css
│   ├── TodoColumn.jsx          # Column container for todos by status
│   └── TodoColumn.css
├── services/
│   └── todoService.js          # Service layer for API calls
├── App.jsx                     # Main app component
├── App.css
├── main.jsx
└── index.css
```

## Backend API Requirements

The application expects a Spring Boot backend running on `http://localhost:8080` with the following endpoints:

### Endpoints

#### Get all todos
```
GET /api/todos
Response: Array of todo objects
```

#### Get todos by status
```
GET /api/todos?status={TODO|IN_PROGRESS|COMPLETED}
Response: Array of todo objects
```

#### Get single todo
```
GET /api/todos/{id}
Response: Todo object
```

#### Create a new todo
```
POST /api/todos
Content-Type: application/json

Request body:
{
  "title": "string",
  "description": "string (optional)",
  "status": "TODO"
}

Response: Created todo object with ID
```

#### Update a todo
```
PUT /api/todos/{id}
Content-Type: application/json

Request body:
{
  "id": number,
  "title": "string",
  "description": "string",
  "status": "TODO|IN_PROGRESS|COMPLETED"
}

Response: Updated todo object
```

#### Update todo status
```
PATCH /api/todos/{id}/status
Content-Type: application/json

Request body:
{
  "status": "TODO|IN_PROGRESS|COMPLETED"
}

Response: Updated todo object
```

#### Delete a todo
```
DELETE /api/todos/{id}
Response: Success message or deleted todo object
```

## Todo Object Structure

```javascript
{
  "id": number,
  "title": "string",
  "description": "string (optional)",
  "status": "TODO" | "IN_PROGRESS" | "COMPLETED",
  "createdAt": "ISO timestamp (optional)",
  "updatedAt": "ISO timestamp (optional)"
}
```

## Running the Application

### Prerequisites
- Node.js and npm
- Spring Boot backend running on http://localhost:8080

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

The application will start on `http://localhost:5173`

### Build
```bash
npm run build
```

### Preview
```bash
npm run preview
```

## Usage

1. Click **"+ Create Todo"** button to open the creation form
2. Enter the title and optional description
3. Click **"Create Todo"** to add the task (appears in Todo column)
4. Click **"Start"** to move a task to "In Progress"
5. Click **"Complete"** to move a task to "Completed"
6. Click **"Edit"** to modify a task
7. Click **"Delete"** to remove a task

## Component Overview

### CreateTodoForm
- Modal dialog for creating new todos
- Validates title is not empty
- Supports title and description fields

### TodoCard
- Displays individual task information
- Inline editing capability
- Status transition buttons (Start/Complete)
- Edit and Delete buttons

### TodoColumn
- Organizes todos by status
- Shows task count
- Displays empty state when no tasks
- Scrollable container

### TodoService
- Centralized API communication
- Error handling
- All CRUD operations
- Status update functionality

## Features in Detail

### Status Flow
- **Todo** → Click "Start" → **In Progress**
- **In Progress** → Click "Complete" → **Completed**
- Any status → Click "Delete" → Removed from all lists

### Editing
- Click "Edit" on any card to enter edit mode
- Modify title and description
- Click "Save" to confirm or "Cancel" to discard changes

### Error Handling
- Connection errors display user-friendly messages
- All API failures are logged to console
- Error banner allows dismissal

## Customization

### Change Backend URL
Edit `src/services/todoService.js` and change `API_BASE_URL`:
```javascript
const API_BASE_URL = 'http://your-backend-url:port/api/todos';
```

### Styling
All components have separate CSS files for easy customization:
- Colors: Modify color values in component CSS files
- Layout: Adjust padding, margins, and layout properties
- Responsive design: Update media queries for different breakpoints

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- The application uses local state management with React hooks
- No external UI library dependencies (pure CSS)
- CORS must be enabled on the Spring Boot backend
- Ensure proper content-type headers in API responses
