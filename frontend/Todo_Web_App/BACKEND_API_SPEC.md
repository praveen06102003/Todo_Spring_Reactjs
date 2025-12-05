# Spring Boot Backend Requirements

This document outlines the expected Spring Boot backend structure for the Todo application to work correctly.

## API Base URL

```
http://localhost:8080/api/todos
```

## Endpoints Specification

### 1. Get All Todos

```
GET /api/todos
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "status": "TODO"
  },
  {
    "id": 2,
    "title": "Complete project",
    "description": "Finish React Todo App",
    "status": "IN_PROGRESS"
  }
]
```

---

### 2. Get Todos by Status

```
GET /api/todos?status=TODO
GET /api/todos?status=IN_PROGRESS
GET /api/todos?status=COMPLETED
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "status": "TODO"
  }
]
```

---

### 3. Get Single Todo

```
GET /api/todos/{id}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "TODO"
}
```

**Response (404 Not Found):**
```json
{
  "error": "Todo not found"
}
```

---

### 4. Create New Todo

```
POST /api/todos
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "TODO"
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "TODO"
}
```

**Validation:**
- `title` is required and must not be empty
- `status` should default to "TODO" if not provided
- `description` is optional

---

### 5. Update Todo

```
PUT /api/todos/{id}
Content-Type: application/json

{
  "id": 1,
  "title": "Updated title",
  "description": "Updated description",
  "status": "IN_PROGRESS"
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "title": "Updated title",
  "description": "Updated description",
  "status": "IN_PROGRESS"
}
```

---

### 6. Update Todo Status

```
PATCH /api/todos/{id}/status
Content-Type: application/json

{
  "status": "COMPLETED"
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "COMPLETED"
}
```

---

### 7. Delete Todo

```
DELETE /api/todos/{id}
```

**Response (200 OK):**
```json
{
  "message": "Todo deleted successfully"
}
```

OR

```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "TODO"
}
```

---

## CORS Configuration

The backend must have CORS enabled to allow requests from `http://localhost:5173` (React dev server):

```java
@Configuration
public class CorsConfig {
  @Bean
  public WebMvcConfigurer corsConfigurer() {
    return new WebMvcConfigurer() {
      @Override
      public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
          .allowedOrigins("http://localhost:5173", "http://localhost:3000")
          .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS")
          .allowedHeaders("*")
          .allowCredentials(true)
          .maxAge(3600);
      }
    };
  }
}
```

## Example Spring Boot Entity

```java
@Entity
@Table(name = "todos")
public class Todo {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false)
  private String title;

  private String description;

  @Enumerated(EnumType.STRING)
  private TodoStatus status = TodoStatus.TODO;

  @CreationTimestamp
  private LocalDateTime createdAt;

  @UpdateTimestamp
  private LocalDateTime updatedAt;

  // Getters and setters...
}

public enum TodoStatus {
  TODO, IN_PROGRESS, COMPLETED
}
```

## Example Spring Boot Controller

```java
@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:5173")
public class TodoController {
  @Autowired
  private TodoService todoService;

  @GetMapping
  public ResponseEntity<List<Todo>> getAllTodos(
    @RequestParam(required = false) TodoStatus status) {
    if (status != null) {
      return ResponseEntity.ok(todoService.getTodosByStatus(status));
    }
    return ResponseEntity.ok(todoService.getAllTodos());
  }

  @GetMapping("/{id}")
  public ResponseEntity<Todo> getTodoById(@PathVariable Long id) {
    return ResponseEntity.ok(todoService.getTodoById(id));
  }

  @PostMapping
  public ResponseEntity<Todo> createTodo(@RequestBody Todo todo) {
    return ResponseEntity.status(HttpStatus.CREATED)
      .body(todoService.saveTodo(todo));
  }

  @PutMapping("/{id}")
  public ResponseEntity<Todo> updateTodo(
    @PathVariable Long id,
    @RequestBody Todo todoDetails) {
    return ResponseEntity.ok(todoService.updateTodo(id, todoDetails));
  }

  @PatchMapping("/{id}/status")
  public ResponseEntity<Todo> updateTodoStatus(
    @PathVariable Long id,
    @RequestBody Map<String, String> request) {
    String status = request.get("status");
    return ResponseEntity.ok(todoService.updateTodoStatus(id, status));
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<?> deleteTodo(@PathVariable Long id) {
    todoService.deleteTodo(id);
    return ResponseEntity.ok(new MessageResponse("Todo deleted successfully"));
  }
}
```

## Status Transitions

The frontend supports these status transitions:

```
TODO → IN_PROGRESS → COMPLETED
  ↑                      ↓
  └──────────────────────┘
```

Users can:
- Move TODO to IN_PROGRESS (via "Start" button)
- Move IN_PROGRESS to COMPLETED (via "Complete" button)
- Move back by editing the task directly
- Delete from any status

## Error Handling

Expected error responses:

**400 Bad Request:**
```json
{
  "error": "Title is required"
}
```

**404 Not Found:**
```json
{
  "error": "Todo not found"
}
```

**500 Internal Server Error:**
```json
{
  "error": "An error occurred while processing your request"
}
```

## Testing the Backend

Use curl or Postman to test:

```bash
# Get all todos
curl http://localhost:8080/api/todos

# Create todo
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","description":"Test desc","status":"TODO"}'

# Update status
curl -X PATCH http://localhost:8080/api/todos/1/status \
  -H "Content-Type: application/json" \
  -d '{"status":"IN_PROGRESS"}'

# Delete todo
curl -X DELETE http://localhost:8080/api/todos/1
```

## Database Schema (Optional)

```sql
CREATE TABLE todos (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'TODO',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Notes

- All responses should include proper HTTP status codes
- All endpoints should accept and return JSON
- Empty arrays are acceptable for list endpoints
- Timestamp fields are optional but recommended
- Ensure proper validation on the backend
- Consider adding authentication/authorization in production
