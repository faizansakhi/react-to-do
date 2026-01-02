import React, { useState } from 'react';

const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState(todo.priority);
  const [editCategory, setEditCategory] = useState(todo.category);
  const [editDueDate, setEditDueDate] = useState(todo.dueDate);

  const handleEdit = () => {
    if (editText.trim()) {
      onEdit(todo.id, {
        text: editText.trim(),
        priority: editPriority,
        category: editCategory,
        dueDate: editDueDate
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setEditPriority(todo.priority);
    setEditCategory(todo.category);
    setEditDueDate(todo.dueDate);
    setIsEditing(false);
  };

  const getCategoryIcon = (category) => {
    const icons = {
      personal: '👤',
      work: '💼',
      shopping: '🛒',
      health: '💪',
      other: '📌'
    };
    return icons[category] || '📌';
  };

  const getPriorityClass = (priority) => {
    return `priority-${priority}`;
  };

  const isOverdue = () => {
    if (!todo.dueDate || todo.completed) return false;
    return new Date(todo.dueDate) < new Date();
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  if (isEditing) {
    return (
      <div className="todo-item editing">
        <div className="edit-form">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="edit-input"
            autoFocus
            maxLength={200}
          />
          
          <div className="edit-options">
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
              className="edit-select"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>

            <select
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
              className="edit-select"
            >
              <option value="personal">Personal</option>
              <option value="work">Work</option>
              <option value="shopping">Shopping</option>
              <option value="health">Health</option>
              <option value="other">Other</option>
            </select>

            <input
              type="date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
              className="edit-date"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div className="edit-actions">
            <button onClick={handleEdit} className="save-btn">
              ✓ Save
            </button>
            <button onClick={handleCancel} className="cancel-btn">
              ✗ Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${getPriorityClass(todo.priority)} ${isOverdue() ? 'overdue' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
          id={`todo-${todo.id}`}
        />
        <label htmlFor={`todo-${todo.id}`} className="checkbox-label"></label>
        
        <div className="todo-details">
          <div className="todo-text">{todo.text}</div>
          <div className="todo-meta">
            <span className="todo-category">
              {getCategoryIcon(todo.category)} {todo.category}
            </span>
            <span className={`todo-priority priority-badge-${todo.priority}`}>
              {todo.priority}
            </span>
            {todo.dueDate && (
              <span className={`todo-due-date ${isOverdue() ? 'overdue-badge' : ''}`}>
                📅 {formatDate(todo.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="todo-actions">
        <button
          onClick={() => setIsEditing(true)}
          className="action-btn edit-btn"
          title="Edit"
        >
          ✏️
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="action-btn delete-btn"
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
