# Troubleshooting Guide

## Common Issues and Solutions

### 1. "Failed to load todos" Message on Startup

**Problem**: Error message shows when app loads.

**Causes**:
- Spring Boot backend is not running
- Backend is running on wrong port
- CORS not enabled on backend
- Network connection issue

**Solutions**:
```bash
# Check if backend is running
curl http://localhost:8080/api/todos

# If not running, start your Spring Boot app
# Then refresh the React app

# If different port, edit src/services/todoService.js
const API_BASE_URL = 'http://localhost:YOUR_PORT/api/todos';
```

---

### 2. Tasks Are Not Appearing in Columns

**Problem**: Columns show "No tasks yet" even after creating tasks.

**Causes**:
- API response format mismatch
- Backend returning invalid data
- Frontend not updating state
- CORS issues with POST request

**Solutions**:
```javascript
// Check browser console (F12) for API errors
// Look for "Error creating todo" message

// Verify backend response format:
// Should be: { id: 1, title: "...", description: "...", status: "TODO" }

// Check if todo has required fields:
// - id (must be present)
// - title (required)
// - status (must be: TODO, IN_PROGRESS, or COMPLETED)
```

**Test the API**:
```bash
# Test POST endpoint
curl -X POST http://localhost:8080/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","description":"Test","status":"TODO"}'

# Should return created todo with ID
```

---

### 3. Edit Button Not Working

**Problem**: Click Edit button but nothing happens.

**Causes**:
- TodoCard component not rendering properly
- State update issue
- CSS preventing interaction

**Solutions**:
```javascript
// Check console for JavaScript errors
// Open DevTools → Console tab

// Verify TodoCard is receiving onEdit prop
// Check if the todo object has id property

// Clear browser cache and reload
// Ctrl+Shift+R (or Cmd+Shift+R on Mac)
```

---

### 4. Delete Button Shows Confirmation But Doesn't Delete

**Problem**: Confirmation dialog appears but task remains.

**Causes**:
- Backend DELETE endpoint not implemented
- Wrong endpoint URL
- Backend not receiving request properly
- Database constraint preventing deletion

**Solutions**:
```bash
# Test DELETE endpoint manually
curl -X DELETE http://localhost:8080/api/todos/1

# Should return 200 OK with success message

# Check Spring Boot backend logs for errors
# Verify database record is actually deleted
```

---

### 5. Status Change Buttons Not Working

**Problem**: "Start" or "Complete" buttons don't move tasks between columns.

**Causes**:
- Backend `/status` endpoint not implemented
- Status value format incorrect
- Response not returning updated todo

**Solutions**:
```bash
# Test PATCH endpoint
curl -X PATCH http://localhost:8080/api/todos/1/status \
  -H "Content-Type: application/json" \
  -d '{"status":"IN_PROGRESS"}'

# Verify status values: TODO, IN_PROGRESS, COMPLETED
# Backend should return updated todo with new status
```

---

### 6. Form Not Submitting / Create Button Disabled

**Problem**: Create button is grayed out or form won't submit.

**Causes**:
- Loading state is true
- Form validation failing
- Title field is empty
- API request still pending

**Solutions**:
```javascript
// Check browser console for errors

// Verify title field has value:
// - Cannot be empty spaces only
// - Must have actual text

// Check if loading spinner shows
// Wait for previous API call to complete

// Clear browser cache:
// Ctrl+Shift+Delete → Clear cookies/cache
```

---

### 7. Tasks Disappear After Refresh

**Problem**: Tasks are created but disappear when page is refreshed.

**Causes**:
- Backend not persisting data to database
- Data stored in memory only (using List instead of database)
- Database connection issue

**Solutions**:
```javascript
// This is expected if backend only stores in memory
// Use a database to persist data

// Verify Spring Boot is configured with:
// - JPA/Hibernate
// - Database connection (MySQL, PostgreSQL, H2)
// - Entity mapping

// Check backend application.properties or application.yml:
spring.datasource.url=jdbc:mysql://localhost:3306/todo_db
spring.jpa.hibernate.ddl-auto=update
```

---

### 8. CORS Error in Browser Console

**Problem**: Error message: "Access to XMLHttpRequest blocked by CORS policy"

**Causes**:
- Spring Boot doesn't have CORS enabled
- CORS configuration incomplete
- Wrong origins configured

**Solutions**:
```java
// Add to Spring Boot configuration:

@Configuration
public class CorsConfig {
  @Bean
  public WebMvcConfigurer corsConfigurer() {
    return new WebMvcConfigurer() {
      @Override
      public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
          .allowedOrigins("http://localhost:5173", "http://localhost:3000")
          .allowedMethods("*")
          .allowedHeaders("*")
          .allowCredentials(true)
          .maxAge(3600);
      }
    };
  }
}
```

---

### 9. Network Error in Console

**Problem**: "Failed to fetch" or network errors.

**Causes**:
- Backend server is down
- Wrong URL in todoService.js
- Firewall blocking requests
- HTTPS/HTTP mismatch

**Solutions**:
```bash
# Test backend connectivity
curl http://localhost:8080/api/todos -v

# Check if port 8080 is open
netstat -an | grep 8080

# Verify URL in todoService.js
# Should be: http://localhost:8080 (no https)

# If using different port, update constant:
const API_BASE_URL = 'http://localhost:8080/api/todos';
```

---

### 10. React App Won't Start / Blank Page

**Problem**: App shows blank or error page.

**Causes**:
- Missing dependencies
- Node version mismatch
- Syntax errors in code
- Port 5173 already in use

**Solutions**:
```bash
# Reinstall dependencies
rm -rf node_modules
npm install

# Check for syntax errors in console
# F12 → Console tab → Look for red errors

# Kill process on port 5173
# Windows:
taskkill /F /IM node.exe

# Linux/Mac:
lsof -ti:5173 | xargs kill -9

# Start again
npm run dev
```

---

### 11. Edit Mode Not Saving / Reverting Changes

**Problem**: Click Save in edit mode but changes don't persist.

**Causes**:
- PUT endpoint returning error
- Backend validation rejecting update
- Title field required but empty

**Solutions**:
```javascript
// Check console for error messages
// Look for "Failed to update todo"

// Verify title is not empty when saving
// Empty titles are not allowed

// Check backend PUT endpoint:
// Should accept and return complete todo object
```

---

### 12. Styling Issues / Layout Broken

**Problem**: UI looks wrong, buttons in wrong place, text overlapping.

**Causes**:
- CSS file not loading
- Vite not bundling CSS
- Browser cache issues
- Viewport meta tag missing

**Solutions**:
```bash
# Hard refresh to clear cache
# Windows/Linux: Ctrl+Shift+R
# Mac: Cmd+Shift+R

# Check if CSS is loading (F12 → Network tab)
# All .css files should show 200 status

# Verify index.html has meta tags:
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

---

### 13. Error: "Cannot read property 'map' of undefined"

**Problem**: JavaScript error in console about map.

**Causes**:
- todos state is undefined
- API returned non-array response
- Component rendering before data loads

**Solutions**:
```javascript
// Already handled in code:
setTodos(Array.isArray(data) ? data : []);

// If still occurring, verify API response is array:
// Should be: [{ id: 1, ... }, { id: 2, ... }]
// Not: { todos: [...] }

// Check backend getAllTodos returns List, not wrapped object
```

---

### 14. Task Count Shows Wrong Number

**Problem**: Column counter doesn't match number of tasks visible.

**Causes**:
- todos state not filtering correctly
- Status values not matching (TODO vs "Todo")
- Filter logic error

**Solutions**:
```javascript
// Verify status values are consistent:
// Must be: "TODO", "IN_PROGRESS", "COMPLETED"
// Not: "todo", "Todo", "in_progress", "InProgress"

// Check filter in App.jsx:
const todosByStatus = {
  TODO: todos.filter((t) => t.status === 'TODO'),
  IN_PROGRESS: todos.filter((t) => t.status === 'IN_PROGRESS'),
  COMPLETED: todos.filter((t) => t.status === 'COMPLETED'),
};
```

---

### 15. Memory Leak Warning in Console

**Problem**: Warning: "Can't perform a React state update on an unmounted component"

**Causes**:
- Async operation completing after unmount
- Cleanup function missing

**Solutions**:
```javascript
// This warning usually appears if:
// 1. User navigates away before API call completes
// 2. Component unmounts before state update

// To fix in production:
useEffect(() => {
  let isMounted = true;
  
  fetchTodos().then(data => {
    if (isMounted) {
      setTodos(data);
    }
  });
  
  return () => {
    isMounted = false; // Cleanup
  };
}, []);
```

---

## Debug Checklist

- [ ] Open browser DevTools (F12)
- [ ] Check Console tab for errors
- [ ] Check Network tab for failed requests
- [ ] Verify Spring Boot is running on port 8080
- [ ] Test API endpoints with curl
- [ ] Check todo objects have: id, title, status fields
- [ ] Verify status values: TODO, IN_PROGRESS, COMPLETED
- [ ] Clear browser cache (Ctrl+Shift+R)
- [ ] Reinstall npm packages if needed
- [ ] Check for JavaScript syntax errors

## Backend Checklist

- [ ] Spring Boot app started successfully
- [ ] Running on http://localhost:8080
- [ ] CORS enabled for http://localhost:5173
- [ ] Database connected and tables created
- [ ] GET /api/todos returns array of todos
- [ ] POST /api/todos accepts and creates todos
- [ ] PUT /api/todos/{id} updates todos
- [ ] DELETE /api/todos/{id} deletes todos
- [ ] PATCH /api/todos/{id}/status updates status

## Getting Help

1. **Check console errors first** (F12 → Console)
2. **Test API endpoints manually** (Use curl or Postman)
3. **Verify backend is running** (curl http://localhost:8080)
4. **Check CORS configuration** (Look for CORS errors)
5. **Review response format** (Should be JSON with correct fields)
6. **Check status values** (Must be exact: TODO, IN_PROGRESS, COMPLETED)

## Still Having Issues?

- Clear all browser cache and storage
- Restart both React and Spring Boot applications
- Check that no other process is using ports 5173 or 8080
- Verify Node.js version is up to date (v16+)
- Make sure Maven/Gradle is properly installed (for Spring Boot)
- Review Spring Boot application logs for detailed error messages
