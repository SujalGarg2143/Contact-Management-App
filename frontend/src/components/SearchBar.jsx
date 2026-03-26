import React from 'react';

const SearchBar = ({ filters, setFilters }) => {
  const tags = ['All', 'Work', 'Family', 'Friend', 'Other'];
  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'name_asc', label: 'Name A → Z' },
    { value: 'name_desc', label: 'Name Z → A' },
  ];

  return (
    <div className="toolbar" id="toolbar">
      <div className="search-bar">
        <span className="search-bar__icon">🔍</span>
        <input
          type="text"
          className="search-bar__input"
          id="search-input"
          placeholder="Search by name, email, phone, company..."
          value={filters.search}
          onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
        />
      </div>

      <div className="filter-group" id="tag-filters">
        {tags.map((tag) => (
          <button
            key={tag}
            className={`filter-btn ${filters.tag === tag ? 'filter-btn--active' : ''}`}
            onClick={() => setFilters((prev) => ({ ...prev, tag }))}
          >
            {tag}
          </button>
        ))}
      </div>

      <select
        className="sort-select"
        id="sort-select"
        value={filters.sort}
        onChange={(e) => setFilters((prev) => ({ ...prev, sort: e.target.value }))}
      >
        {sortOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SearchBar;
