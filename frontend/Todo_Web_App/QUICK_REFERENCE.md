# Todo App - Quick Reference Card

## 🎯 Core Features at a Glance

```
┌─────────────────────────────────────────────────────┐
│          TODO WEB APPLICATION                       │
├─────────────────────────────────────────────────────┤
│                                                     │
│  [+ Create Todo]                                    │
│                                                     │
│  ┌──────────┐  ┌──────────────┐  ┌─────────────┐  │
│  │   TODO   │  │ IN PROGRESS  │  │ COMPLETED   │  │
│  │ (n tasks)│  │ (n tasks)    │  │ (n tasks)   │  │
│  │          │  │              │  │             │  │
│  │ [CARD 1] │  │  [CARD 1]    │  │  [CARD 1]   │  │
│  │ [CARD 2] │  │  [CARD 2]    │  │  [CARD 2]   │  │
│  │ [CARD 3] │  │  [CARD 3]    │  │  [CARD 3]   │  │
│  │          │  │              │  │             │  │
│  └──────────┘  └──────────────┘  └─────────────┘  │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## 📱 Task Card Operations

```
╔═══════════════════════════════════════╗
║  Buy Groceries                        ║
║  Milk, eggs, bread                    ║
║                                       ║
║  [Start] [Edit] [Delete]              ║  ← Click buttons
╚═══════════════════════════════════════╝

TODO Card:      [Start]   [Edit]  [Delete]
IN_PROGRESS:    [Complete] [Edit]  [Delete]
COMPLETED:      [Edit]  [Delete]
```

---

## 🔄 Task Status Flow

```
[TODO]
  ↓ Click "Start"
[IN_PROGRESS]
  ↓ Click "Complete"
[COMPLETED]
```

---

## 📝 Form Modal

```
┌──────────────────────────────────┐
│  Create New Todo                 │
├──────────────────────────────────┤
│  Title: [________________]        │
│  Description: [__________]       │
│             [__________]         │
│                                  │
│  [Create Todo]  [Cancel]         │
└──────────────────────────────────┘
```

---

## 🛠️ Component Hierarchy

```
App
├── Header
│   └── + Create Todo Button
├── Error Banner (if error)
├── Loading Message (if loading)
├── CreateTodoForm Modal (if open)
│   ├── Title Input
│   ├── Description Input
│   └── Action Buttons
└── Columns Container
    ├── TodoColumn (TODO)
    │   └── TodoCard[]
    │       ├── Title
    │       ├── Description
    │       ├── Status Buttons
    │       └── Action Buttons
    ├── TodoColumn (IN_PROGRESS)
    │   └── TodoCard[]
    └── TodoColumn (COMPLETED)
        └── TodoCard[]
```

---

## 🔌 API Calls

```
┌─────────────────────────────────┐
│   User Action                   │
└────────────┬────────────────────┘
             │
             ▼
┌─────────────────────────────────┐
│  Component Event Handler        │
└────────────┬────────────────────┘
             │
             ▼
┌─────────────────────────────────┐
│  todoService Method             │
│  - fetch()                      │
│  - Response handling            │
│  - Error handling               │
└────────────┬────────────────────┘
             │
             ▼ HTTP Request
┌─────────────────────────────────┐
│  Spring Boot API                │
│  /api/todos                     │
└────────────┬────────────────────┘
             │
             ▼ HTTP Response
┌─────────────────────────────────┐
│  JSON Response                  │
│  { id, title, status, ...}      │
└────────────┬────────────────────┘
             │
             ▼
┌─────────────────────────────────┐
│  setTodos() Update State        │
└────────────┬────────────────────┘
             │
             ▼
┌─────────────────────────────────┐
│  Component Re-renders           │
│  Updated UI                     │
└─────────────────────────────────┘
```

---

## 📂 File Structure

```
src/
├── App.jsx (Main component)
├── App.css
├── main.jsx
├── index.css (Global styles)
├── components/
│   ├── CreateTodoForm.jsx
│   ├── CreateTodoForm.css
│   ├── TodoCard.jsx
│   ├── TodoCard.css
│   ├── TodoColumn.jsx
│   └── TodoColumn.css
└── services/
    └── todoService.js (API layer)
```

---

## 🎨 Color Reference

| Action | Color | Hex |
|--------|-------|-----|
| Create/Save | Green | #4CAF50 |
| Start/Transition | Blue | #2196F3 |
| Edit | Orange | #FF9800 |
| Delete | Red | #f44336 |
| Background | Light Gray | #f5f5f5 |
| Text | Dark Gray | #333 |

---

## 🚀 Commands Reference

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

---

## 🔗 API Endpoints Reference

```
GET    /api/todos              Get all todos
GET    /api/todos?status=TODO  Get by status
GET    /api/todos/{id}         Get single todo
POST   /api/todos              Create new todo
PUT    /api/todos/{id}         Update todo
DELETE /api/todos/{id}         Delete todo
PATCH  /api/todos/{id}/status  Update status only
```

---

## 📋 Todo Object Structure

```javascript
{
  id: 1,                    // Required (from backend)
  title: "Task title",      // Required
  description: "Details",   // Optional
  status: "TODO",           // Required: TODO | IN_PROGRESS | COMPLETED
  createdAt: "2025-12-05T10:00:00Z",  // Optional
  updatedAt: "2025-12-05T10:00:00Z"   // Optional
}
```

---

## 🧠 State Management

### App State
```javascript
{
  todos: [],           // Array of all todos
  showForm: false,     // Modal visibility
  loading: false,      // API call in progress
  error: null          // Error message
}
```

### TodoCard State
```javascript
{
  isEditing: false,         // Edit mode toggle
  editedTitle: "...",       // Temporary title
  editedDescription: ""     // Temporary description
}
```

---

## ⚡ Key Functions

### In App.jsx
```javascript
fetchTodos()              // Load todos from backend
handleCreateTodo()        // Create new todo
handleEditTodo()          // Update existing todo
handleDeleteTodo()        // Delete todo
handleStatusChange()      // Move task to new status
```

### In todoService.js
```javascript
getAllTodos()             // GET all
getTodosByStatus()        // GET filtered
getTodoById()             // GET single
createTodo()              // POST new
updateTodo()              // PUT update
updateTodoStatus()        // PATCH status
deleteTodo()              // DELETE
```

---

## 🐛 Debugging Checklist

- [ ] Backend running on localhost:8080?
- [ ] Browser console open (F12)?
- [ ] Check for red error messages
- [ ] Network tab shows API calls?
- [ ] API returns JSON array?
- [ ] Todo objects have id field?
- [ ] Status values correct?
- [ ] CORS enabled in backend?

---

## 📊 Response Examples

### Create Todo Response
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs",
  "status": "TODO"
}
```

### Update Status Response
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs",
  "status": "IN_PROGRESS"
}
```

### Get All Response
```json
[
  {"id": 1, "title": "Task 1", "status": "TODO"},
  {"id": 2, "title": "Task 2", "status": "IN_PROGRESS"},
  {"id": 3, "title": "Task 3", "status": "COMPLETED"}
]
```

---

## 🎯 User Journey

```
Landing Page (Load todos)
    ↓
View 3 Columns (Todo/In Progress/Completed)
    ↓
Click "+ Create Todo"
    ↓
Fill Form → Submit
    ↓
New Task in "Todo" Column
    ↓
[Options]
├─ Click "Start" → Moves to "In Progress"
├─ Click "Edit" → Modify task
├─ Click "Delete" → Remove task
└─ [Repeat]
```

---

## 🔐 Error Handling

| Error | Cause | Solution |
|-------|-------|----------|
| "Failed to load todos" | Backend offline | Start backend on :8080 |
| CORS error | Wrong origin | Enable CORS in backend |
| Tasks not appearing | Invalid response | Check API returns array |
| Empty title error | Form validation | Title is required |
| Delete not working | DELETE endpoint broken | Implement DELETE endpoint |

---

## 📱 Responsive Behavior

| Screen Size | Layout |
|------------|--------|
| > 1200px | 3 columns side-by-side |
| 768-1200px | Adjusted width/spacing |
| < 768px | Stacked (single column) |

---

## 🎓 Learning Order

1. **QUICK_START.md** - Get it running (5 min)
2. **App.jsx** - Understand main component
3. **Components/** - Study each component
4. **todoService.js** - Learn API layer
5. **ARCHITECTURE.md** - Understand full system
6. **BACKEND_API_SPEC.md** - Know backend requirements

---

## ✅ Verification Checklist

- [ ] App starts without errors
- [ ] Create todo works
- [ ] Edit todo works
- [ ] Move tasks between columns
- [ ] Delete with confirmation
- [ ] Error handling visible
- [ ] Responsive design works
- [ ] No console errors

---

## 💡 Tips & Tricks

✅ Press F12 to debug
✅ Use curl to test API endpoints
✅ Check Network tab for requests
✅ Clear cache with Ctrl+Shift+R
✅ Read error messages carefully
✅ Start with QUICK_START.md
✅ Reference BACKEND_API_SPEC.md for API format
✅ Check TROUBLESHOOTING.md for issues

---

## 🎉 You're Ready!

```
npm install → npm run dev → http://localhost:5173
```

**Happy coding!** 🚀
