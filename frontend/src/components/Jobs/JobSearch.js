// Job search and filter component
import React, { useState } from 'react';

const JobSearch = ({ onSearch, loading }) => {
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    company: '',
    jobType: '',
    experienceLevel: '',
    salaryMin: '',
    salaryMax: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Remove empty values
    const cleanFilters = Object.fromEntries(
      Object.entries(filters).filter(([_, value]) => value !== '')
    );
    onSearch(cleanFilters);
  };

  const handleReset = () => {
    setFilters({
      search: '',
      location: '',
      company: '',
      jobType: '',
      experienceLevel: '',
      salaryMin: '',
      salaryMax: ''
    });
    onSearch({});
  };

  return (
    <div className="job-search">
      <form onSubmit={handleSubmit} className="search-form">
        {/* Main search bar */}
        <div className="search-main">
          <div className="search-field">
            <input
              type="text"
              name="search"
              placeholder="Search jobs, companies, or keywords..."
              value={filters.search}
              onChange={handleInputChange}
              className="search-input"
            />
          </div>
          <div className="search-field">
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={filters.location}
              onChange={handleInputChange}
              className="search-input"
            />
          </div>
          <button 
            type="submit" 
            className="btn btn-primary search-btn"
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Search Jobs'}
          </button>
        </div>

        {/* Advanced filters */}
        <div className="search-filters">
          <div className="filter-row">
            <div className="filter-field">
              <label htmlFor="company">Company</label>
              <input
                type="text"
                id="company"
                name="company"
                placeholder="Company name"
                value={filters.company}
                onChange={handleInputChange}
                className="filter-input"
              />
            </div>

            <div className="filter-field">
              <label htmlFor="jobType">Job Type</label>
              <select
                id="jobType"
                name="jobType"
                value={filters.jobType}
                onChange={handleInputChange}
                className="filter-select"
              >
                <option value="">Any Type</option>
                <option value="full-time">Full Time</option>
                <option value="part-time">Part Time</option>
                <option value="contract">Contract</option>
                <option value="freelance">Freelance</option>
                <option value="internship">Internship</option>
              </select>
            </div>

            <div className="filter-field">
              <label htmlFor="experienceLevel">Experience Level</label>
              <select
                id="experienceLevel"
                name="experienceLevel"
                value={filters.experienceLevel}
                onChange={handleInputChange}
                className="filter-select"
              >
                <option value="">Any Level</option>
                <option value="entry">Entry Level</option>
                <option value="mid">Mid Level</option>
                <option value="senior">Senior Level</option>
                <option value="executive">Executive</option>
              </select>
            </div>
          </div>

          <div className="filter-row">
            <div className="filter-field">
              <label htmlFor="salaryMin">Min Salary</label>
              <input
                type="number"
                id="salaryMin"
                name="salaryMin"
                placeholder="Min salary"
                value={filters.salaryMin}
                onChange={handleInputChange}
                className="filter-input"
                min="0"
              />
            </div>

            <div className="filter-field">
              <label htmlFor="salaryMax">Max Salary</label>
              <input
                type="number"
                id="salaryMax"
                name="salaryMax"
                placeholder="Max salary"
                value={filters.salaryMax}
                onChange={handleInputChange}
                className="filter-input"
                min="0"
              />
            </div>

            <div className="filter-actions">
              <button 
                type="button" 
                onClick={handleReset}
                className="btn btn-outline"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default JobSearch;