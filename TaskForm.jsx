import React, { useState } from 'react';

const TaskForm = ({ onAddTask, categories }) => {
  const [taskName, setTaskName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (taskName.trim()) {
      onAddTask(taskName.trim(), selectedCategory);
      setTaskName('');
      setSelectedCategory(categories[0]);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          className="form-input"
          placeholder="Enter a new task..."
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          required
        />
        
        <select
          className="form-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        
        <button type="submit" className="add-button">
          Add Task
        </button>
      </div>
    </form>
  );
};

export default TaskForm;