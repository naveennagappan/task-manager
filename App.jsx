import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import FilterBar from './components/FilterBar.jsx';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState({
    category: 'All',
    status: 'All'
  });

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskName, category) => {
    const newTask = {
      id: Date.now(),
      name: taskName,
      category: category,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const filteredTasks = tasks.filter(task => {
    const categoryMatch = filter.category === 'All' || task.category === filter.category;
    const statusMatch = 
      filter.status === 'All' || 
      (filter.status === 'Completed' && task.completed) ||
      (filter.status === 'Active' && !task.completed);
    
    return categoryMatch && statusMatch;
  });

  const categories = ['Work', 'Study', 'Personal'];
  const statusOptions = ['All', 'Active', 'Completed'];

  // Calculate statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const activeTasks = totalTasks - completedTasks;

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>Task Tracker</h1>
          <p>Organize your tasks by categories</p>
        </header>

        <TaskForm onAddTask={addTask} categories={categories} />
        
        <FilterBar
          categories={['All', ...categories]}
          statusOptions={statusOptions}
          filter={filter}
          onFilterChange={setFilter}
        />

        <TaskList
          tasks={filteredTasks}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
        />

        {tasks.length === 0 && (
          <div className="empty-state">
            <h3>No tasks yet</h3>
            <p>Add your first task to get started!</p>
          </div>
        )}

        {tasks.length > 0 && (
          <div className="stats">
            <span>Total: {totalTasks}</span>
            <span>Active: {activeTasks}</span>
            <span>Completed: {completedTasks}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;