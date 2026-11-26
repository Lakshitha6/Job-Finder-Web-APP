import { useState, useEffect } from 'react';
import { getJobs } from './api';
import JobCard from './components/JobCard';
import FilterBar from './components/FilterBar';
import './App.css';

function App() {
  const [jobs, setJobs] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // 1. Filter State
  const [filters, setFilters] = useState({
    search: '',
    job_type: 'All',
    location: 'All',
    source: 'All'
  });


    const fetchJobs = async (currentPage, currentFilters, append = false ) => {
    setLoading(true);

    const result = await getJobs(currentPage, 12, currentFilters); 
    
    if (result.success) {
      if (result.data.length === 0) {
        setHasMore(false);
        if (!append) setJobs([]);
      } else {
        setJobs(prevJobs => append ? [...prevJobs, ...result.data] : result.data);
        setPage(currentPage);
        setHasMore(result.data.length === 12);
      }
    }
    setLoading(false);
  };


  // 3. Initial Load
  useEffect(() => {
    fetchJobs(1, filters);
  }, []);

  // 4. Handle Filter Changes
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setJobs([]);
    setHasMore(true);
    fetchJobs(1, newFilters, false);
  };

    const loadMore = () => {
    fetchJobs(page + 1, filters, true);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Job Finder Aggregator</h1>
        <p>Find your dream job at dream place</p>
      </header>

      <FilterBar filters={filters} onFilterChange={handleFilterChange} />

      {loading && jobs.length === 0 ? (
        <p className="loading">Loading latest jobs...</p>
      ) : (
        <>
          <div className="jobs-grid">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>

          {jobs.length === 0 && !loading && (
            <p style={{textAlign: 'center', marginTop: '40px'}}>No jobs found matching your criteria.</p>
          )}

          {hasMore && jobs.length > 0 && (
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <button 
                onClick={loadMore} 
                disabled={loading}
                className="load-more-btn"
              >
                {loading ? 'Loading...' : 'Load More Jobs'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;