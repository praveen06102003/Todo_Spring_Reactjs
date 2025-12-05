import TodoCard from './TodoCard';
import './TodoColumn.css';

export default function TodoColumn({ title, todos, onEdit, onDelete, onStatusChange }) {
  return (
    <div className="todo-column">
      <h2 className="column-title">{title}</h2>
      <div className="column-count">
        {todos.length} {todos.length === 1 ? 'task' : 'tasks'}
      </div>
      <div className="todos-container">
        {todos.length === 0 ? (
          <div className="empty-state">No tasks yet</div>
        ) : (
          todos.map((todo) => (
            <TodoCard
              key={todo.id}
              todo={todo}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))
        )}
      </div>
    </div>
  );
}
