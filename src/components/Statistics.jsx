import React from 'react';

const Statistics = ({ todos }) => {
  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;
  const completionRate = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;

  const priorityCounts = {
    high: todos.filter(t => !t.completed && t.priority === 'high').length,
    medium: todos.filter(t => !t.completed && t.priority === 'medium').length,
    low: todos.filter(t => !t.completed && t.priority === 'low').length,
  };

  const overdueTodos = todos.filter(todo => {
    if (!todo.dueDate || todo.completed) return false;
    return new Date(todo.dueDate) < new Date();
  }).length;

  return (
    <div className="statistics">
      <div className="stat-card">
        <div className="stat-value">{totalTodos}</div>
        <div className="stat-label">Total Tasks</div>
      </div>

      <div className="stat-card">
        <div className="stat-value">{activeTodos}</div>
        <div className="stat-label">Active</div>
      </div>

      <div className="stat-card">
        <div className="stat-value">{completedTodos}</div>
        <div className="stat-label">Completed</div>
      </div>

      <div className="stat-card">
        <div className="stat-value">{completionRate}%</div>
        <div className="stat-label">Completion</div>
      </div>

      {priorityCounts.high > 0 && (
        <div className="stat-card priority-high">
          <div className="stat-value">{priorityCounts.high}</div>
          <div className="stat-label">High Priority</div>
        </div>
      )}

      {overdueTodos > 0 && (
        <div className="stat-card overdue">
          <div className="stat-value">{overdueTodos}</div>
          <div className="stat-label">Overdue</div>
        </div>
      )}
    </div>
  );
};

export default Statistics;
