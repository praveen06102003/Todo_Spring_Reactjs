# Todo Web Application - Complete Project Guide

## 📋 Overview

A complete, production-ready Todo web application built with **React + Vite** that integrates with a **Spring Boot backend**. The application features a clean, minimal 3-column layout (Todo, In Progress, Completed) with full CRUD operations and a professional service layer.

---

## 📁 Documentation Files

### Quick Reference
| Document | Purpose | Best For |
|----------|---------|----------|
| **QUICK_START.md** | Get up and running in 5 minutes | First-time users |
| **SETUP.md** | Detailed setup and features | Understanding the app |
| **IMPLEMENTATION_SUMMARY.md** | What was built and how | Project overview |

### Technical Documentation
| Document | Purpose | Best For |
|----------|---------|----------|
| **ARCHITECTURE.md** | System design and data flow | Developers |
| **BACKEND_API_SPEC.md** | Expected API endpoints | Backend developers |
| **TROUBLESHOOTING.md** | Common issues and fixes | Problem-solving |

---

## 🚀 Quick Start (60 seconds)

```bash
# 1. Install dependencies
npm install

# 2. Start React dev server
npm run dev

# 3. Start Spring Boot backend (in another terminal)
# Your backend should run on http://localhost:8080

# 4. Open browser
# http://localhost:5173
```

**That's it!** The app will now connect to your backend and load todos.

---

## 📦 Project Structure

```
Todo_Web_App/
├── src/
│   ├── components/              # React components
│   │   ├── CreateTodoForm.jsx   # Modal form for new todos
│   │   ├── CreateTodoForm.css
│   │   ├── TodoCard.jsx         # Task card with editing
│   │   ├── TodoCard.css
│   │   ├── TodoColumn.jsx       # Status columns
│   │   └── TodoColumn.css
│   ├── services/
│   │   └── todoService.js       # Spring Boot API integration
│   ├── App.jsx                  # Main component
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── Documentation/
│   ├── QUICK_START.md           # Getting started
│   ├── SETUP.md                 # Detailed setup
│   ├── IMPLEMENTATION_SUMMARY.md # What was built
│   ├── ARCHITECTURE.md          # System design
│   ├── BACKEND_API_SPEC.md      # API requirements
│   ├── TROUBLESHOOTING.md       # Problem solving
│   └── this file (PROJECT_GUIDE.md)
├── package.json
├── vite.config.js
└── eslint.config.js
```

---

## ✨ Features Implemented

### UI/UX
- ✅ **3-Column Layout**: Todo | In Progress | Completed
- ✅ **Minimal Design**: Clean, focused, no clutter
- ✅ **Task Counters**: Shows number of tasks per column
- ✅ **Empty States**: Clear messaging when no tasks
- ✅ **Responsive Design**: Works on desktop, tablet, mobile

### Functionality
- ✅ **Create Todos**: Modal form with validation
- ✅ **Edit Tasks**: Inline editing with save/cancel
- ✅ **Delete Tasks**: With confirmation dialog
- ✅ **Move Tasks**: Change status via buttons
  - "Start" → Move TODO to IN_PROGRESS
  - "Complete" → Move IN_PROGRESS to COMPLETED
- ✅ **Task Details**: Support for title + description

### Technical
- ✅ **Service Layer**: `todoService.js` for all API calls
- ✅ **Error Handling**: User-friendly error messages
- ✅ **Loading States**: Visual feedback during API calls
- ✅ **CORS Compatible**: Works with Spring Boot backends
- ✅ **State Management**: React hooks (no Redux needed)

---

## 🔌 API Integration

The app communicates with Spring Boot backend via REST API:

```
Backend URL: http://localhost:8080/api/todos
```

### Required Endpoints

```
GET    /api/todos                    Get all todos
POST   /api/todos                    Create new todo
PUT    /api/todos/{id}               Update todo
DELETE /api/todos/{id}               Delete todo
PATCH  /api/todos/{id}/status        Update status
```

### Todo Object Format

```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "TODO"
}
```

**Valid Statuses**: `TODO`, `IN_PROGRESS`, `COMPLETED`

---

## 📖 How to Use

### Creating a Todo
1. Click **"+ Create Todo"** button in header
2. Fill in **Title** (required) and **Description** (optional)
3. Click **"Create Todo"** button
4. Task appears in **"Todo"** column

### Moving Tasks
1. **Todo → In Progress**: Click **"Start"** button
2. **In Progress → Completed**: Click **"Complete"** button
3. Completed tasks remain in the last column

### Editing a Task
1. Click **"Edit"** button on any task
2. Modify **Title** and **Description**
3. Click **"Save"** to confirm or **"Cancel"** to discard

### Deleting a Task
1. Click **"Delete"** button on any task
2. Confirm deletion in dialog box
3. Task is removed from all columns

---

## 🛠️ Technology Stack

**Frontend**
- React 19.2.0
- Vite 7.2.4
- CSS3 (custom styling)
- Fetch API

**Backend** (Required)
- Spring Boot
- Spring Web (REST API)
- Spring Data JPA
- Any SQL Database

**No External Dependencies**
- No UI library (Bootstrap, Material-UI, etc.)
- No state management library (Redux, Zustand, etc.)
- Pure React + CSS

---

## 📋 Component Reference

### CreateTodoForm
Modal dialog for creating new tasks.
- **Props**: `onSubmit(data)`, `onCancel()`
- **State**: form input values
- **Features**: Form validation, modal overlay

### TodoCard
Individual task display and editing.
- **Props**: `todo`, `onEdit()`, `onDelete()`, `onStatusChange()`
- **State**: edit mode, temporary values
- **Features**: Inline editing, status buttons, delete

### TodoColumn
Container for tasks by status.
- **Props**: `title`, `todos[]`, handlers
- **Features**: Scrollable, empty state, task counter

### todoService
Centralized API communication layer.
- **Methods**: getAllTodos, createTodo, updateTodo, deleteTodo, updateTodoStatus
- **Features**: Error handling, automatic JSON parsing

---

## ⚙️ Configuration

### Change Backend URL
Edit `src/services/todoService.js`:
```javascript
const API_BASE_URL = 'http://your-backend-url:port/api/todos';
```

### Change Colors
Edit component CSS files (search for hex colors):
- Primary: `#4CAF50` (green)
- Delete: `#f44336` (red)
- Edit: `#FF9800` (orange)
- Start: `#2196F3` (blue)

### Customize Column Names
Edit `App.jsx` columns section:
```jsx
<TodoColumn title="Your Custom Name" ... />
```

---

## 🔍 Debugging Tips

### Check Backend Connection
```bash
curl http://localhost:8080/api/todos
```

### View Browser Console
1. Press `F12` to open DevTools
2. Click **Console** tab
3. Look for error messages

### Test API Endpoints
```bash
# Create todo
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","status":"TODO"}'

# Update status
curl -X PATCH http://localhost:8080/api/todos/1/status \
  -H "Content-Type: application/json" \
  -d '{"status":"IN_PROGRESS"}'
```

### Common Issues
- **"Failed to load todos"** → Backend not running
- **Tasks not appearing** → Check API response format
- **CORS errors** → Enable CORS in Spring Boot
- **Blank page** → Check console for JavaScript errors

See **TROUBLESHOOTING.md** for detailed solutions.

---

## 🎨 Customization Examples

### Add Due Dates
1. Update backend to include `dueDate` field
2. Modify TodoCard to display due date
3. Update CreateTodoForm to accept date input

### Add Task Priority
1. Add `priority` field to backend
2. Color-code cards based on priority
3. Add priority selector to form

### Add Task Categories/Tags
1. Add `category` field to backend
2. Display as badges on cards
3. Add category filter to UI

### Enable Drag & Drop
1. Install `react-beautiful-dnd`
2. Wrap columns in DndContext
3. Move tasks between columns by dragging

---

## 📱 Responsive Design

The app automatically adjusts for different screen sizes:

| Breakpoint | Layout |
|-----------|--------|
| > 1200px | 3 columns side-by-side |
| 768-1200px | Adjusted spacing |
| < 768px | Stacked columns (vertical) |

---

## 🧪 Testing Checklist

- [ ] Create a new todo
- [ ] Edit todo title
- [ ] Edit todo description
- [ ] Move todo to In Progress
- [ ] Move task to Completed
- [ ] Delete a todo
- [ ] Task counter updates correctly
- [ ] Error message displays if backend offline
- [ ] App works on mobile browser
- [ ] App works on tablet
- [ ] Can't submit with empty title
- [ ] Confirmation dialog appears for deletion

---

## 📚 Documentation Map

```
START HERE
    ↓
QUICK_START.md (5 min read)
    ↓
SETUP.md (Detailed features)
    ↓
IMPLEMENTATION_SUMMARY.md (What was built)
    ↓
ARCHITECTURE.md (How it works)
    ↓
BACKEND_API_SPEC.md (Backend requirements)
    ↓
TROUBLESHOOTING.md (When things go wrong)
```

---

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

Creates optimized bundle in `dist/` folder.

### Deploy to Hosting
1. Build the app: `npm run build`
2. Upload `dist/` folder to web server
3. Configure backend URL in `todoService.js`
4. Deploy Spring Boot backend
5. Enable CORS for your domain

---

## 📝 Notes

- **No Database Queries**: All data goes through Spring Boot backend
- **State Management**: React hooks only (no Redux)
- **Styling**: Pure CSS, no CSS-in-JS framework
- **Performance**: Lightweight, fast load times
- **Accessibility**: Semantic HTML, keyboard navigation

---

## ❓ FAQ

**Q: Can I use this with a different backend?**
A: Yes! Just modify the API endpoints in `todoService.js` to match your backend.

**Q: Do I need to install additional packages?**
A: Only what's in `package.json` (React, React-DOM, Vite). All other functionality is built-in.

**Q: Can I change the colors?**
A: Yes! Edit the color hex codes in the component CSS files.

**Q: How do I add more features?**
A: Create new components, add methods to `todoService.js`, and integrate with your backend API.

**Q: Is this production-ready?**
A: Yes! Add authentication/authorization as needed for your use case.

---

## 📞 Support

- Check **TROUBLESHOOTING.md** for common issues
- Review **ARCHITECTURE.md** to understand the system
- Inspect browser console (F12) for error messages
- Test API endpoints with curl or Postman
- Verify Spring Boot is running and CORS is enabled

---

## 📄 License

This project is provided as-is for educational and commercial use.

---

## 🎉 You're All Set!

1. ✅ Install dependencies: `npm install`
2. ✅ Start dev server: `npm run dev`
3. ✅ Start Spring Boot backend
4. ✅ Open http://localhost:5173
5. ✅ Create, edit, and manage todos!

**Happy coding!** 🚀
