# Visual Architecture & Component Map

## 🏗️ Complete System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                     │
│                    REACT TODO APPLICATION                          │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                      App.jsx                               │   │
│  │  ├─ State: todos, showForm, loading, error               │   │
│  │  ├─ Methods: handleCreate, handleEdit, handleDelete       │   │
│  │  └─ Renders: Header, Columns, Modal, Error Banner         │   │
│  └────────────┬────────────────────────────────────────────────┘   │
│               │                                                     │
│         ┌─────┴─────────────────────┬──────────────┐               │
│         │                           │              │               │
│         ▼                           ▼              ▼               │
│  ┌────────────────┐         ┌──────────────┐  ┌──────────────┐   │
│  │   Header       │         │ Create Form  │  │   Columns    │   │
│  │ + Button       │         │   (Modal)    │  │  Container   │   │
│  └────────────────┘         └──────────────┘  └──────┬───────┘   │
│                                                       │            │
│                                   ┌─────────────────┼────────┐   │
│                                   │                 │        │   │
│                                   ▼                 ▼        ▼   │
│                            ┌─────────────┐ ┌─────────────┐ ...   │
│                            │TodoColumn 1 │ │TodoColumn 2 │       │
│                            │   (TODO)    │ │(IN_PROGRESS)│       │
│                            └──────┬──────┘ └──────┬──────┘       │
│                                   │              │               │
│              ┌────────────────────┴──────────────┘               │
│              │                                                   │
│              ▼                                                   │
│      ┌──────────────────┐                                        │
│      │  TodoCard        │ (Multiple instances)                   │
│      │  ├─ Title        │                                        │
│      │  ├─ Description  │                                        │
│      │  └─ Buttons      │                                        │
│      │    ├─ Start      │                                        │
│      │    ├─ Edit       │                                        │
│      │    └─ Delete     │                                        │
│      └──────────────────┘                                        │
│                                                                     │
└────────────────┬──────────────────────────────────────────────────┘
                 │
                 │ Imports
                 │
         ┌───────▼────────────┐
         │  todoService.js    │
         ├────────────────────┤
         │ API Integration    │
         ├────────────────────┤
         │ Methods:           │
         │ - getAllTodos()    │
         │ - createTodo()     │
         │ - updateTodo()     │
         │ - deleteTodo()     │
         │ - updateStatus()   │
         └───────┬────────────┘
                 │
         HTTP Calls (Fetch API)
                 │
    ┌────────────▼────────────┐
    │  Spring Boot Backend    │
    ├─────────────────────────┤
    │  http://localhost:8080  │
    ├─────────────────────────┤
    │  API Endpoints:         │
    │  /api/todos             │
    │  /api/todos/{id}        │
    │  /api/todos/{id}/status │
    └────────────┬────────────┘
                 │
    ┌────────────▼────────────┐
    │    Database             │
    ├─────────────────────────┤
    │  todos table            │
    │  - id                   │
    │  - title                │
    │  - description          │
    │  - status               │
    │  - timestamps           │
    └─────────────────────────┘
```

---

## 📊 Component Dependency Tree

```
App
│
├── Header
│   └── [+ Create Todo Button]
│
├── Conditional Elements
│   ├── Error Banner (if error exists)
│   ├── Loading Message (if loading)
│   └── CreateTodoForm Modal (if showForm = true)
│       ├── Form Input Fields
│       ├── Submit Button
│       └── Cancel Button
│
└── Columns Container
    ├── TodoColumn
    │   └── TodoCard (mapped for each TODO status)
    │       ├── Start Button
    │       ├── Edit Button
    │       └── Delete Button
    │
    ├── TodoColumn
    │   └── TodoCard (mapped for each IN_PROGRESS status)
    │       ├── Complete Button
    │       ├── Edit Button
    │       └── Delete Button
    │
    └── TodoColumn
        └── TodoCard (mapped for each COMPLETED status)
            ├── Edit Button
            └── Delete Button
```

---

## 🔄 Data Flow Diagram

### Creating a Todo

```
User Click
    ↓
Event: onClick -> setShowForm(true)
    ↓
Modal Opens (CreateTodoForm Component)
    ↓
User Enters Data
    ↓
User Click Submit
    ↓
Event: onSubmit -> handleCreateTodo(formData)
    ↓
Calls: todoService.createTodo(formData)
    ↓
HTTP: POST /api/todos
    ↓
Backend Creates Record
    ↓
Response: { id, title, description, status: "TODO" }
    ↓
setTodos(prev => [...prev, newTodo])
    ↓
Component Re-renders
    ↓
New Card Appears in "TODO" Column
    ↓
Modal Closes
```

### Moving a Task

```
User Click "Start" Button
    ↓
Event: onClick -> handleStatusChange(id, "IN_PROGRESS")
    ↓
Calls: todoService.updateTodoStatus(id, "IN_PROGRESS")
    ↓
HTTP: PATCH /api/todos/{id}/status
    ↓
Backend Updates Record
    ↓
Response: { ...todo, status: "IN_PROGRESS" }
    ↓
setTodos(prev => prev.map(t => t.id === id ? response : t))
    ↓
Component Re-renders
    ↓
Task Moves from "TODO" to "IN_PROGRESS" Column
```

### Editing a Task

```
User Click "Edit" Button
    ↓
TodoCard State: setIsEditing(true)
    ↓
Card Switches to Edit Mode
    ↓
User Modifies Title/Description
    ↓
User Click "Save"
    ↓
Event: onClick -> handleEditSave()
    ↓
Calls: handleEdit(updatedTodo)
    ↓
Calls: todoService.updateTodo(id, updatedTodo)
    ↓
HTTP: PUT /api/todos/{id}
    ↓
Backend Updates Record
    ↓
Response: { ...todo, updatedData }
    ↓
setTodos(prev => prev.map(t => t.id === id ? response : t))
    ↓
setIsEditing(false)
    ↓
Card Exits Edit Mode
    ↓
Card Displays Updated Data
```

### Deleting a Task

```
User Click "Delete" Button
    ↓
Confirm Dialog: "Are you sure?"
    ↓
User Confirms
    ↓
Event: handleDeleteTodo(id)
    ↓
Calls: todoService.deleteTodo(id)
    ↓
HTTP: DELETE /api/todos/{id}
    ↓
Backend Deletes Record
    ↓
Response: { message: "Deleted" }
    ↓
setTodos(prev => prev.filter(t => t.id !== id))
    ↓
Component Re-renders
    ↓
Card Removed from Column
```

---

## 📁 File Organization Diagram

```
src/
│
├── App.jsx ────────────┐
│                       │
├── main.jsx            ├─ Entry Points
│                       │
├── index.css           ├─ Global Styles
├── App.css ────────────┤
│                       │
├── components/ ────────┴─ Component Files
│   ├── CreateTodoForm.jsx
│   ├── CreateTodoForm.css
│   ├── TodoCard.jsx
│   ├── TodoCard.css
│   ├── TodoColumn.jsx
│   └── TodoColumn.css
│
├── services/ ──────────┬─ API Layer
│   └── todoService.js ─┴
│
└── assets/
    └── [images, etc.]
```

---

## 🎯 State Management Flow

```
App Component (Main State Container)
│
├── State Variables
│   ├── todos[] ─────────────┐
│   ├── showForm ────────────┤─── Passed to Children
│   ├── loading ─────────────┤
│   └── error ───────────────┘
│
├── Event Handlers
│   ├── handleCreateTodo()  ──┐
│   ├── handleEditTodo()    ──┤─── Called by Children
│   ├── handleDeleteTodo()  ──┤
│   └── handleStatusChange()──┘
│
└── Updates (setTodos, setError, etc.)
    │
    ├── Triggered by API responses
    ├── Re-renders affected components
    └── Updates displayed data
```

---

## 🔌 API Call Flow

```
React Component
    │
    ▼
Call todoService Method
    │
    ├─ getAllTodos()
    ├─ createTodo(data)
    ├─ updateTodo(id, data)
    ├─ updateTodoStatus(id, status)
    └─ deleteTodo(id)
    │
    ▼
Fetch API
    │
    ├─ GET, POST, PUT, DELETE, PATCH
    ├─ Headers: Content-Type: application/json
    ├─ Body: JSON serialized data
    │
    ▼
Spring Boot Backend
    │
    ├─ @GetMapping /api/todos
    ├─ @PostMapping /api/todos
    ├─ @PutMapping /api/todos/{id}
    ├─ @DeleteMapping /api/todos/{id}
    └─ @PatchMapping /api/todos/{id}/status
    │
    ▼
Database
    │
    └─ CRUD Operations
    │
    ▼
Response (JSON)
    │
    ├─ 200 OK with data
    ├─ 201 Created with data
    ├─ 404 Not Found
    └─ 500 Server Error
    │
    ▼
Error Handling
    │
    ├─ Check response.ok
    ├─ Parse JSON
    ├─ Throw error if needed
    ├─ Log to console
    │
    ▼
React Component
    │
    └─ Update state (setTodos, setError)
```

---

## 🎨 Styling Hierarchy

```
Browser Styles
    │
    ▼
index.css (Global)
    ├─ :root variables
    ├─ Base elements (body, button, input, etc.)
    ├─ Typography (h1, h2, h3, etc.)
    └─ Responsive media queries
    │
    ▼
App.css (App Layout)
    ├─ .app-container
    ├─ .app-header
    ├─ .columns-container
    ├─ .error-banner
    └─ Media queries
    │
    ▼
Component CSS (Specific Styles)
    ├─ CreateTodoForm.css
    ├─ TodoCard.css
    └─ TodoColumn.css
    │
    ▼
Final Rendered UI
```

---

## 🧩 Component Relationship Map

```
App
├── Manages: todos[], showForm, loading, error
├── Handles: API calls, state updates
│
├─ Imports
│   ├─ CreateTodoForm
│   ├─ TodoColumn (rendered 3 times)
│   └─ todoService
│
└─ Contains
   ├─ Header (UI)
   ├─ Error Banner (conditional)
   ├─ Loading State (conditional)
   ├─ CreateTodoForm (conditional)
   │  └─ Receives: onSubmit, onCancel
   │  └─ Calls: handleCreateTodo()
   │
   └─ Columns Container
      ├─ TodoColumn (TODO)
      │  └─ Receives: title, todos, handlers
      │  └─ Contains: TodoCard[]
      │
      ├─ TodoColumn (IN_PROGRESS)
      │  └─ Receives: title, todos, handlers
      │  └─ Contains: TodoCard[]
      │
      └─ TodoColumn (COMPLETED)
         └─ Receives: title, todos, handlers
         └─ Contains: TodoCard[]

TodoColumn
├── Receives: title, todos[], handlers
├── Renders: Column header, task counter
│
└─ Contains
   └─ TodoCard (mapped from todos array)
      ├─ Receives: todo, handlers
      ├─ State: isEditing, editedTitle, editedDescription
      │
      ├─ Renders
      │  ├─ Normal Mode: Title, description, buttons
      │  └─ Edit Mode: Input fields, save/cancel
      │
      └─ Calls
         ├─ onEdit(updatedTodo)
         ├─ onDelete(id)
         └─ onStatusChange(id, status)
```

---

## 🚀 Component Lifecycle

```
Initial Load
    ├─ App component mounts
    ├─ useEffect triggered
    ├─ fetchTodos() called
    ├─ todoService.getAllTodos()
    ├─ API call to backend
    ├─ Response received
    ├─ setTodos() updates state
    ├─ Components re-render
    └─ Todos displayed in columns

User Action (Create)
    ├─ User clicks "+ Create Todo"
    ├─ setShowForm(true)
    ├─ CreateTodoForm component appears
    ├─ User fills form and submits
    ├─ handleCreateTodo() called
    ├─ todoService.createTodo() called
    ├─ API POST request sent
    ├─ Backend creates record
    ├─ Response received with new todo
    ├─ setTodos() adds to array
    ├─ Component re-renders
    ├─ New card appears in "TODO" column
    └─ Modal closes

User Action (Edit)
    ├─ User clicks "Edit" on card
    ├─ TodoCard state: isEditing = true
    ├─ Card enters edit mode
    ├─ User modifies fields
    ├─ User clicks "Save"
    ├─ handleEdit() called
    ├─ todoService.updateTodo() called
    ├─ API PUT request sent
    ├─ Backend updates record
    ├─ Response received
    ├─ setTodos() updates array
    ├─ Component re-renders
    └─ Card exits edit mode with new data

User Action (Move)
    ├─ User clicks "Start" or "Complete"
    ├─ handleStatusChange() called
    ├─ todoService.updateTodoStatus() called
    ├─ API PATCH request sent
    ├─ Backend updates status
    ├─ Response received
    ├─ setTodos() updates array
    ├─ Components re-render
    └─ Task moves to new column

User Action (Delete)
    ├─ User clicks "Delete"
    ├─ Confirmation dialog appears
    ├─ User confirms
    ├─ handleDeleteTodo() called
    ├─ todoService.deleteTodo() called
    ├─ API DELETE request sent
    ├─ Backend deletes record
    ├─ Response received
    ├─ setTodos() removes from array
    ├─ Component re-renders
    └─ Card removed from display
```

---

## 📊 Status Flow

```
┌─────────────────────────────────────────┐
│  Task Lifecycle by Status               │
└─────────────────────────────────────────┘

CREATION
    │
    ▼
┌─────────────┐
│    TODO     │  ← New tasks start here
│ (n tasks)   │
└────────┬────┘
         │
    Click "Start"
         │
         ▼
┌──────────────────┐
│  IN_PROGRESS     │  ← Working on it
│  (n tasks)       │
└────────┬─────────┘
         │
    Click "Complete"
         │
         ▼
┌──────────────────┐
│   COMPLETED      │  ← Done
│   (n tasks)      │
└──────────────────┘
         │
    [Can still edit/delete]
         │
         ▼
    Delete or Archive
```

---

## 🎯 Key Interaction Points

```
User Interactions
    │
    ├─ Header
    │  └─ Click "+ Create Todo" → setShowForm(true)
    │
    ├─ CreateTodoForm
    │  ├─ Submit → handleCreateTodo()
    │  └─ Cancel → setShowForm(false)
    │
    ├─ TodoCard (TODO Status)
    │  ├─ Start → handleStatusChange(id, "IN_PROGRESS")
    │  ├─ Edit → setIsEditing(true)
    │  └─ Delete → handleDeleteTodo(id)
    │
    ├─ TodoCard (IN_PROGRESS Status)
    │  ├─ Complete → handleStatusChange(id, "COMPLETED")
    │  ├─ Edit → setIsEditing(true)
    │  └─ Delete → handleDeleteTodo(id)
    │
    └─ TodoCard (COMPLETED Status)
       ├─ Edit → setIsEditing(true)
       └─ Delete → handleDeleteTodo(id)
```

---

## ✨ Complete Visual Summary

```
┌──────────────────────────────────────────────────────────┐
│                                                          │
│               TODO WEB APPLICATION                       │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ HEADER: Todo App | [+ Create Todo Button]         │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ [Error Banner] (if error)                          │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ COLUMNS CONTAINER (3 Columns)                     │ │
│  │                                                   │ │
│  │ ┌─────────┐ ┌────────────┐ ┌──────────────┐    │ │
│  │ │  TODO   │ │IN PROGRESS │ │  COMPLETED   │    │ │
│  │ │ 3 tasks │ │  2 tasks   │ │  1 task      │    │ │
│  │ │         │ │            │ │              │    │ │
│  │ │ [Card1] │ │  [Card1]   │ │  [Card1]     │    │ │
│  │ │ [Card2] │ │  [Card2]   │ │              │    │ │
│  │ │ [Card3] │ │            │ │              │    │ │
│  │ │         │ │            │ │              │    │ │
│  │ └─────────┘ └────────────┘ └──────────────┘    │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │ [Create Todo Modal] (if showForm = true)          │ │
│  │ ┌─────────────────────────────────────────────┐   │ │
│  │ │ Create New Todo                            │   │ │
│  │ │ Title: [_______________________]           │   │ │
│  │ │ Description: [__________________]          │   │ │
│  │ │             [__________________]           │   │ │
│  │ │ [Create Todo] [Cancel]                    │   │ │
│  │ └─────────────────────────────────────────────┘   │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
└──────────────────────────────────────────────────────────┘

All powered by React Hooks & Fetch API ✨
Connected to Spring Boot Backend 🔌
Responsive Design Ready 📱
```

---

This visual guide helps understand:
- ✅ Component structure
- ✅ Data flow
- ✅ State management
- ✅ API integration
- ✅ User interactions

**Reference this whenever you need to understand how pieces fit together!**
