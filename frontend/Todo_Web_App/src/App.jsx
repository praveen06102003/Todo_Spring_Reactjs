import { useState, useEffect } from 'react';
import './App.css';
import CreateTodoForm from './components/CreateTodoForm';
import TodoColumn from './components/TodoColumn';
import { todoService } from './services/todoService';

function App() {
  const [todos, setTodos] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch todos from backend
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await todoService.getAllTodos();
      setTodos(Array.isArray(data) ? data : []);
    } catch (err) {
      setError('Failed to load todos. Make sure the backend is running on http://localhost:8080');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTodo = async (todoData) => {
    try {
      const newTodo = await todoService.createTodo(todoData);
      setTodos((prev) => [...prev, newTodo]);
      setShowForm(false);
    } catch (err) {
      setError('Failed to create todo');
      console.error('Error:', err);
    }
  };

  const handleEditTodo = async (updatedTodo) => {
    try {
      const response = await todoService.updateTodo(updatedTodo.id, updatedTodo);
      setTodos((prev) =>
        prev.map((todo) => (todo.id === updatedTodo.id ? response : todo))
      );
    } catch (err) {
      setError('Failed to update todo');
      console.error('Error:', err);
    }
  };

  const handleDeleteTodo = async (id) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      try {
        await todoService.deleteTodo(id);
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
      } catch (err) {
        setError('Failed to delete todo');
        console.error('Error:', err);
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await todoService.updateTodoStatus(id, newStatus);
      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? response : todo))
      );
    } catch (err) {
      setError('Failed to update todo status');
      console.error('Error:', err);
    }
  };

  // Organize todos by status
  const todosByStatus = {
    TODO: todos.filter((t) => t.status === 'TODO'),
    IN_PROGRESS: todos.filter((t) => t.status === 'IN_PROGRESS'),
    COMPLETED: todos.filter((t) => t.status === 'COMPLETED'),
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Todo Application</h1>
        <button
          className="btn-create-todo"
          onClick={() => setShowForm(true)}
          disabled={loading}
        >
          + Create Todo
        </button>
      </header>

      {error && (
        <div className="error-banner">
          {error}
          <button onClick={() => setError(null)} className="btn-close-error">
            ×
          </button>
        </div>
      )}

      {loading && <div className="loading">Loading todos...</div>}

      <div className="columns-container">
        <TodoColumn
          title="Todo"
          todos={todosByStatus.TODO}
          onEdit={handleEditTodo}
          onDelete={handleDeleteTodo}
          onStatusChange={handleStatusChange}
        />
        <TodoColumn
          title="In Progress"
          todos={todosByStatus.IN_PROGRESS}
          onEdit={handleEditTodo}
          onDelete={handleDeleteTodo}
          onStatusChange={handleStatusChange}
        />
        <TodoColumn
          title="Completed"
          todos={todosByStatus.COMPLETED}
          onEdit={handleEditTodo}
          onDelete={handleDeleteTodo}
          onStatusChange={handleStatusChange}
        />
      </div>

      {showForm && (
        <CreateTodoForm
          onSubmit={handleCreateTodo}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

export default App;
