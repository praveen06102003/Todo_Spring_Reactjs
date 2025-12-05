# Todo Application Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    REACT FRONTEND                               │
│              (http://localhost:5173)                            │
└─────────────────────────────────────────────────────────────────┘

        ┌──────────────────────────────────────┐
        │         App Component                │
        │  (Main State Management)             │
        ├──────────────────────────────────────┤
        │ - todos (state)                      │
        │ - showForm (state)                   │
        │ - loading (state)                    │
        │ - error (state)                      │
        │                                      │
        │ Event Handlers:                      │
        │ - handleCreateTodo()                 │
        │ - handleEditTodo()                   │
        │ - handleDeleteTodo()                 │
        │ - handleStatusChange()               │
        └──────────────────────────────────────┘
                    │
        ┌───────────┼───────────┐
        │           │           │
        ▼           ▼           ▼
    ┌────────┐ ┌────────┐ ┌────────┐
    │Create  │ │TodoCol │ │TodoCol │
    │TodoForm│ │umn 1   │ │umn 2   │ ...
    │        │ │        │ │        │
    │(Modal) │ │ TODO   │ │ IN_PRO │
    │        │ │        │ │GRESS   │
    │        │ │        │ │        │
    └────────┘ └─┬──────┘ └─┬──────┘
                 │          │
                 │ ┌────────┘
                 ▼ ▼
            ┌─────────────┐
            │  TodoCard   │ (Multiple instances)
            │             │
            │ - Title     │
            │ - Desc      │
            │ - Buttons   │
            └─────────────┘
                    │
        ┌───────────┴────────────┐
        │                        │
        ▼                        ▼
    ┌─────────────┐      ┌─────────────────┐
    │  todoService│      │   User Actions  │
    │  (API Calls)│      │                 │
    │             │      │ - Click Start   │
    │ Methods:    │      │ - Click Complete│
    │ - getAllTodo│      │ - Click Edit    │
    │ - createTodo│      │ - Click Delete  │
    │ - updateTodo│      │ - Click Create  │
    │ - deleteTodo│      │ - Submit Form   │
    │ - updateStatus      └─────────────────┘
    └─────────────┘
            │
            │ HTTP Requests
            │
    ┌───────▼──────────────────────────────┐
    │  SPRING BOOT BACKEND                 │
    │  (http://localhost:8080)             │
    ├───────────────────────────────────────┤
    │                                       │
    │  API Endpoints:                       │
    │  GET    /api/todos                    │
    │  POST   /api/todos                    │
    │  PUT    /api/todos/{id}               │
    │  DELETE /api/todos/{id}               │
    │  PATCH  /api/todos/{id}/status        │
    │                                       │
    │  ┌─────────────────────────────────┐ │
    │  │  TodoController                 │ │
    │  │  - @GetMapping                  │ │
    │  │  - @PostMapping                 │ │
    │  │  - @PutMapping                  │ │
    │  │  - @DeleteMapping               │ │
    │  │  - @PatchMapping                │ │
    │  └─────────────────────────────────┘ │
    │                                       │
    │  ┌─────────────────────────────────┐ │
    │  │  TodoService                    │ │
    │  │  - Business Logic               │ │
    │  │  - Validation                   │ │
    │  └─────────────────────────────────┘ │
    │                                       │
    │  ┌─────────────────────────────────┐ │
    │  │  TodoRepository                 │ │
    │  │  - JPA / Database Access        │ │
    │  └─────────────────────────────────┘ │
    │                                       │
    └───────────────────────────────────────┘
                    │
                    ▼
            ┌──────────────────┐
            │  DATABASE        │
            │  (MySQL/H2/etc)  │
            │                  │
            │  todos table:    │
            │  - id            │
            │  - title         │
            │  - description   │
            │  - status        │
            │  - createdAt     │
            │  - updatedAt     │
            └──────────────────┘
```

## Component Hierarchy

```
App
├── Header (UI Element)
│   └── "+ Create Todo" Button
├── Error Banner (Conditional)
├── Loading State (Conditional)
├── CreateTodoForm (Modal - Conditional)
│   ├── Form Fields
│   └── Action Buttons
└── Columns Container
    ├── TodoColumn (Status: TODO)
    │   └── TodoCard[] (Multiple)
    │       ├── Title
    │       ├── Description
    │       ├── Status Buttons
    │       ├── Edit Button
    │       └── Delete Button
    ├── TodoColumn (Status: IN_PROGRESS)
    │   └── TodoCard[] (Multiple)
    └── TodoColumn (Status: COMPLETED)
        └── TodoCard[] (Multiple)
```

## Data Flow

### Creating a Todo
```
User Click "+ Create Todo"
        ↓
Modal Form Opens
        ↓
User Fills Form & Clicks "Create"
        ↓
handleCreateTodo() Called
        ↓
todoService.createTodo(data)
        ↓
POST /api/todos with FormData
        ↓
Spring Boot Creates Record
        ↓
Returns New Todo with ID
        ↓
setTodos() Updates React State
        ↓
Component Re-renders
        ↓
New Card Appears in "Todo" Column
```

### Updating Todo Status
```
User Clicks "Start" Button
        ↓
handleStatusChange(id, "IN_PROGRESS") Called
        ↓
todoService.updateTodoStatus(id, status)
        ↓
PATCH /api/todos/{id}/status
        ↓
Spring Boot Updates Status
        ↓
Returns Updated Todo
        ↓
setTodos() Updates React State
        ↓
Component Re-renders
        ↓
Task Moves to "In Progress" Column
```

### Editing a Todo
```
User Clicks "Edit" Button
        ↓
TodoCard Switches to Edit Mode
        ↓
User Modifies Fields
        ↓
User Clicks "Save"
        ↓
handleEditTodo(updatedData) Called
        ↓
todoService.updateTodo(id, data)
        ↓
PUT /api/todos/{id}
        ↓
Spring Boot Updates Record
        ↓
Returns Updated Todo
        ↓
setTodos() Updates React State
        ↓
Component Re-renders
        ↓
Card Exits Edit Mode with New Data
```

### Deleting a Todo
```
User Clicks "Delete" Button
        ↓
Confirmation Dialog Shows
        ↓
User Confirms Delete
        ↓
handleDeleteTodo(id) Called
        ↓
todoService.deleteTodo(id)
        ↓
DELETE /api/todos/{id}
        ↓
Spring Boot Deletes Record
        ↓
Returns Success Response
        ↓
setTodos() Updates React State
        ↓
Component Re-renders
        ↓
Card Removed from Column
```

## State Management

### App Component State

```javascript
{
  todos: [
    {
      id: 1,
      title: "Buy groceries",
      description: "Milk, eggs, bread",
      status: "TODO"
    },
    // ... more todos
  ],
  showForm: false,      // Modal visibility
  loading: false,       // API call in progress
  error: null           // Error message (if any)
}
```

### TodoCard Component State

```javascript
{
  isEditing: false,      // Edit mode toggle
  editedTitle: "...",    // Temporary edited title
  editedDescription: "" // Temporary edited description
}
```

## Service Layer (todoService.js)

```javascript
todoService = {
  getAllTodos()              // GET /api/todos
  getTodosByStatus(status)   // GET /api/todos?status=X
  getTodoById(id)            // GET /api/todos/{id}
  createTodo(data)           // POST /api/todos
  updateTodo(id, data)       // PUT /api/todos/{id}
  updateTodoStatus(id, status) // PATCH /api/todos/{id}/status
  deleteTodo(id)             // DELETE /api/todos/{id}
}
```

## Event Flow

```
TodoCard Component
        │
        ├── onEdit → handleEditTodo → todoService.updateTodo
        │
        ├── onDelete → handleDeleteTodo → todoService.deleteTodo
        │
        └── onStatusChange → handleStatusChange → todoService.updateTodoStatus
        
App Header
        │
        └── onClick → setShowForm(true) → Open Modal
        
CreateTodoForm
        │
        └── onSubmit → handleCreateTodo → todoService.createTodo
```

## Key Interactions

1. **Initial Load**: useEffect → fetchTodos → todoService.getAllTodos → Parse & setTodos
2. **Create**: Click Button → Show Form → Submit → createTodo → Add to todos array
3. **Edit**: Click Edit → Toggle Edit Mode → Modify → Click Save → updateTodo → Refresh state
4. **Move**: Click Status Button → updateTodoStatus → Refresh todos state
5. **Delete**: Click Delete → Confirm → deleteTodo → Remove from todos array

## Error Handling Flow

```
API Call Fails
        ↓
Service Catches Error
        ↓
Error Logged to Console
        ↓
Error Thrown to Component
        ↓
Component Catches Error
        ↓
setError() Updates State
        ↓
Error Banner Displays to User
        ↓
User Can Dismiss Error
```

## Styling Architecture

```
index.css (Global Styles)
        │
        ├── Variables
        ├── Typography
        ├── Base Elements
        └── Common Styles
        
App.css (App Component)
        │
        ├── .app-container (Main layout)
        ├── .app-header (Header styling)
        ├── .btn-create-todo (Create button)
        ├── .columns-container (Layout)
        ├── .error-banner (Error display)
        └── Media queries (Responsive)
        
Component CSS Files (Individual Styles)
        │
        ├── CreateTodoForm.css
        ├── TodoCard.css
        └── TodoColumn.css
```

## Responsive Breakpoints

```
Desktop (> 1200px)
├── 3 Columns side-by-side
├── Full height layout
└── Normal spacing

Tablet (768px - 1200px)
├── Adjusted column widths
├── Reduced gap between columns
└── Adjusted padding

Mobile (< 768px)
├── Stacked columns (vertical)
├── Full width columns
└── Adjusted heights
```

## Technology Stack

**Frontend**
- React 19.2.0 (UI Library)
- React Hooks (State Management)
- Vite 7.2.4 (Build Tool)
- Fetch API (HTTP Client)
- CSS3 (Styling)

**Backend** (Expected)
- Spring Boot
- Spring Data JPA
- Spring Web (REST API)
- Database (MySQL, PostgreSQL, H2, etc.)

**Browser APIs Used**
- Fetch API
- Window Confirm Dialog
- Local Component State
