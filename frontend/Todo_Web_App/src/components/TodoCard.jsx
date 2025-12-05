import { useState } from 'react';
import './TodoCard.css';

export default function TodoCard({ todo, onEdit, onDelete, onStatusChange }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(todo.title);
  const [editedDescription, setEditedDescription] = useState(todo.description || '');

  const handleEditSave = () => {
    if (editedTitle.trim()) {
      onEdit({
        ...todo,
        title: editedTitle,
        description: editedDescription,
      });
      setIsEditing(false);
    }
  };

  const handleEditCancel = () => {
    setEditedTitle(todo.title);
    setEditedDescription(todo.description || '');
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="todo-card editing">
        <input
          type="text"
          value={editedTitle}
          onChange={(e) => setEditedTitle(e.target.value)}
          className="edit-input"
        />
        <textarea
          value={editedDescription}
          onChange={(e) => setEditedDescription(e.target.value)}
          className="edit-textarea"
          rows="2"
        ></textarea>
        <div className="edit-actions">
          <button onClick={handleEditSave} className="btn-save">
            Save
          </button>
          <button onClick={handleEditCancel} className="btn-cancel-edit">
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-card">
      <h3 className="todo-title">{todo.title}</h3>
      {todo.description && <p className="todo-description">{todo.description}</p>}
      <div className="todo-actions">
        {todo.status !== 'COMPLETED' && (
          <>
            {todo.status === 'TODO' && (
              <button
                onClick={() => onStatusChange(todo.id, 'IN_PROGRESS')}
                className="btn-action btn-start"
              >
                Start
              </button>
            )}
            {todo.status === 'IN_PROGRESS' && (
              <button
                onClick={() => onStatusChange(todo.id, 'COMPLETED')}
                className="btn-action btn-complete"
              >
                Complete
              </button>
            )}
          </>
        )}
        <button onClick={() => setIsEditing(true)} className="btn-action btn-edit">
          Edit
        </button>
        <button onClick={() => onDelete(todo.id)} className="btn-action btn-delete">
          Delete
        </button>
      </div>
    </div>
  );
}
