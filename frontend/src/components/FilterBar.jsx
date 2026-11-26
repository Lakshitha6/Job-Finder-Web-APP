import './FilterBar.css';


const FilterBar = ({ filters, onFilterChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    const newFilters = { ...filters, [name]: value };
    
    onFilterChange(newFilters);
  };

  return (
    <div className="filter-bar">
      <input
        type="text"
        name="search"
        placeholder="Search title, company, or skills..."
        value={filters.search}
        onChange={handleChange}
        className="search-input"
      />

      <select name="job_type" value={filters.job_type} onChange={handleChange}>
        <option value="All">All Types</option>
        <option value="Full-time">Full-time</option>
        <option value="Internship">Internship</option>
        <option value="Part-time">Part-time</option>
        <option value="Contract">Contract</option>
      </select>

      <select name="location" value={filters.location} onChange={handleChange}>
        <option value="All">All Locations</option>
        <option value="Colombo">Colombo</option>
        <option value="Remote">Remote</option>
        <option value="Kandy">Kandy</option>
      </select>

      <select name="source" value={filters.source} onChange={handleChange}>
        <option value="All">All Sources</option>
        <option value="Rooster.jobs">Rooster.jobs</option>
        <option value="ITPro.lk">ITPro.lk</option>
        <option value="Jobseeker.lk">Jobseeker.lk</option>
      </select>
    </div>
  );
};

export default FilterBar;