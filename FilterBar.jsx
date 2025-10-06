import React from 'react';

const FilterBar = ({ categories, statusOptions, filter, onFilterChange }) => {
  const handleCategoryChange = (category) => {
    onFilterChange({ ...filter, category });
  };

  const handleStatusChange = (status) => {
    onFilterChange({ ...filter, status });
  };

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <span className="filter-label">Category:</span>
        <select
          className="form-select"
          value={filter.category}
          onChange={(e) => handleCategoryChange(e.target.value)}
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <span className="filter-label">Status:</span>
        <select
          className="form-select"
          value={filter.status}
          onChange={(e) => handleStatusChange(e.target.value)}
        >
          {statusOptions.map(status => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default FilterBar;