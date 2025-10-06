import React from 'react';

const TaskItem = ({ task, onToggle, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getCategoryClass = (category) => {
    const categoryMap = {
      'Work': 'category-work',
      'Study': 'category-study',
      'Personal': 'category-personal'
    };
    return categoryMap[category] || 'category-work';
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      
      <div className="task-content">
        <span className="task-name">{task.name}</span>
        <div className="task-meta">
          <span className={`task-category ${getCategoryClass(task.category)}`}>
            {task.category}
          </span>
          <span className="task-date">
            Added: {formatDate(task.createdAt)}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <button
          className="delete-button"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;