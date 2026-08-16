import { useState } from 'react';

function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');

  const handleStartEdit = () => {
    setIsEditing(true);
    setEditValue(todo.text);
  };

  const handleUpdate = () => {
    const trimmed = editValue.trim();
    if (!trimmed) return;

    onUpdate(todo.id, trimmed);
    setIsEditing(false);
    setEditValue('');
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditValue('');
  };

  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleUpdate();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <li
      className={`todo-item ${todo.completed ? 'completed' : ''} ${
        isEditing ? 'editing' : ''
      }`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        disabled={isEditing}
      />

      {isEditing ? (
        <>
          <input
            type="text"
            className="edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleEditKeyDown}
            autoFocus
          />
          <div className="todo-actions">
            <button type="button" className="update-btn" onClick={handleUpdate}>
              Update
            </button>
            <button type="button" className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <span className="todo-text">{todo.text}</span>
          <div className="todo-actions">
            <button type="button" className="edit-btn" onClick={handleStartEdit}>
              Edit
            </button>
            <button
              type="button"
              className="delete-btn"
              onClick={() => onDelete(todo.id)}
              aria-label="Delete todo"
            >
              ×
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;
