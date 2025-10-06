import React from 'react';
import TaskItem from './TaskItem.jsx';

const TaskList = ({ tasks, onToggleTask, onDeleteTask }) => {
  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggleTask}
          onDelete={onDeleteTask}
        />
      ))}
    </div>
  );
};

export default TaskList;