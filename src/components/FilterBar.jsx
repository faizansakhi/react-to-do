import React from 'react';

const FilterBar = ({ filter, setFilter, sortBy, setSortBy, onClearCompleted, completedCount }) => {
  return (
    <div className="filter-bar">
      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Active
        </button>
        <button
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      <div className="sort-section">
        <label htmlFor="sort-select" className="sort-label">Sort by:</label>
        <select
          id="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="created">Date Created</option>
          <option value="priority">Priority</option>
          <option value="dueDate">Due Date</option>
          <option value="alphabetical">A-Z</option>
        </select>
      </div>

      {completedCount > 0 && (
        <button
          className="clear-completed-btn"
          onClick={onClearCompleted}
        >
          Clear Completed ({completedCount})
        </button>
      )}
    </div>
  );
};

export default FilterBar;
