// Home page with job listings
import React, { useState, useEffect } from 'react';
import { useQuery } from 'react-query';
import { jobsAPI, handleApiError } from '../services/api';
import JobCard from '../components/Jobs/JobCard';
import JobSearch from '../components/Jobs/JobSearch';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const Home = () => {
  const [searchParams, setSearchParams] = useState({});
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch jobs with React Query
  const {
    data: jobsData,
    isLoading,
    error,
    refetch
  } = useQuery(
    ['jobs', searchParams, currentPage],
    () => jobsAPI.getJobs({ ...searchParams, page: currentPage, limit: 12 }),
    {
      keepPreviousData: true,
    }
  );

  const handleSearch = (filters) => {
    setSearchParams(filters);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading && !jobsData) {
    return <LoadingSpinner message="Loading jobs..." />;
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Error Loading Jobs</h2>
        <p>{handleApiError(error)}</p>
        <button onClick={() => refetch()} className="btn btn-primary">
          Try Again
        </button>
      </div>
    );
  }

  const jobs = jobsData?.jobs || [];
  const pagination = jobsData?.pagination || {};

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Find Your Dream Job</h1>
            <p>Discover thousands of job opportunities from top companies</p>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="search-section">
        <div className="container">
          <JobSearch onSearch={handleSearch} loading={isLoading} />
        </div>
      </section>

      {/* Jobs Section */}
      <section className="jobs-section">
        <div className="container">
          <div className="section-header">
            <h2>
              {searchParams.search || Object.keys(searchParams).length > 0
                ? `Search Results (${pagination.total || 0} jobs found)`
                : `Latest Jobs (${pagination.total || 0} available)`
              }
            </h2>
          </div>

          {isLoading ? (
            <LoadingSpinner message="Searching jobs..." />
          ) : jobs.length > 0 ? (
            <>
              <div className="jobs-grid">
                {jobs.map((job) => (
                  <JobCard key={job._id} job={job} />
                ))}
              </div>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="pagination">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={!pagination.hasPrev}
                    className="btn btn-outline"
                  >
                    Previous
                  </button>

                  <div className="page-numbers">
                    {[...Array(pagination.pages)].map((_, index) => {
                      const page = index + 1;
                      return (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`btn ${
                            page === currentPage ? 'btn-primary' : 'btn-outline'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={!pagination.hasNext}
                    className="btn btn-outline"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="no-jobs">
              <h3>No jobs found</h3>
              <p>
                {Object.keys(searchParams).length > 0
                  ? 'Try adjusting your search filters or search terms.'
                  : 'No jobs are currently available. Please check back later.'}
              </p>
              {Object.keys(searchParams).length > 0 && (
                <button
                  onClick={() => handleSearch({})}
                  className="btn btn-primary"
                >
                  View All Jobs
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2>Why Choose JobBoard?</h2>
          <div className="features-grid">
            <div className="feature">
              <h3>Easy Search</h3>
              <p>Find jobs with our powerful search and filtering system</p>
            </div>
            <div className="feature">
              <h3>Top Companies</h3>
              <p>Access opportunities from leading companies worldwide</p>
            </div>
            <div className="feature">
              <h3>Quick Apply</h3>
              <p>Apply to jobs quickly with our streamlined process</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;