// Job details page
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { jobsAPI, handleApiError } from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const {
    data: job,
    isLoading,
    error
  } = useQuery(
    ['job', id],
    () => jobsAPI.getJobById(id),
    {
      enabled: !!id,
    }
  );

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatSalary = (salary) => {
    if (!salary || (!salary.min && !salary.max)) return 'Salary not specified';
    
    const currency = salary.currency || 'USD';
    const min = salary.min ? `${currency} ${salary.min.toLocaleString()}` : '';
    const max = salary.max ? `${currency} ${salary.max.toLocaleString()}` : '';
    
    if (min && max) {
      return `${min} - ${max}`;
    } else if (min) {
      return `From ${min}`;
    } else if (max) {
      return `Up to ${max}`;
    }
  };

  const isJobOwner = isAuthenticated && user && job && 
    job.postedByUserId._id === user.id;

  if (isLoading) {
    return <LoadingSpinner message="Loading job details..." />;
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Error Loading Job</h2>
        <p>{handleApiError(error)}</p>
        <button onClick={() => navigate('/')} className="btn btn-primary">
          Back to Jobs
        </button>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="error-container">
        <h2>Job Not Found</h2>
        <p>The job you're looking for doesn't exist or has been removed.</p>
        <button onClick={() => navigate('/')} className="btn btn-primary">
          Back to Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="job-details-page">
      <div className="container">
        {/* Back button */}
        <button 
          onClick={() => navigate(-1)} 
          className="btn btn-outline back-btn"
        >
          ← Back
        </button>

        <div className="job-details">
          {/* Job Header */}
          <div className="job-header">
            <div className="job-title-section">
              <h1>{job.title}</h1>
              <div className="job-meta">
                <span className="company">{job.company}</span>
                <span className="location">📍 {job.location}</span>
                <span className={`job-type ${job.jobType}`}>
                  {job.jobType}
                </span>
              </div>
            </div>
            
            <div className="job-actions">
              {isJobOwner ? (
                <div className="owner-actions">
                  <Link 
                    to={`/edit-job/${job._id}`}
                    className="btn btn-outline"
                  >
                    Edit Job
                  </Link>
                </div>
              ) : (
                <div className="apply-actions">
                  {isAuthenticated ? (
                    <button className="btn btn-primary">
                      Apply Now
                    </button>
                  ) : (
                    <Link to="/login" className="btn btn-primary">
                      Sign In to Apply
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Job Details Grid */}
          <div className="job-content">
            <div className="job-main">
              {/* Job Description */}
              <section className="job-section">
                <h2>Job Description</h2>
                <div className="job-description">
                  <p>{job.description}</p>
                </div>
              </section>

              {/* Skills */}
              {job.skills && job.skills.length > 0 && (
                <section className="job-section">
                  <h2>Required Skills</h2>
                  <div className="skills-list">
                    {job.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <div className="job-sidebar">
              {/* Job Info */}
              <div className="job-info-card">
                <h3>Job Information</h3>
                <div className="info-item">
                  <label>Salary</label>
                  <span>{formatSalary(job.salary)}</span>
                </div>
                <div className="info-item">
                  <label>Experience Level</label>
                  <span className="capitalize">{job.experienceLevel}</span>
                </div>
                <div className="info-item">
                  <label>Job Type</label>
                  <span className="capitalize">{job.jobType}</span>
                </div>
                <div className="info-item">
                  <label>Posted On</label>
                  <span>{formatDate(job.datePosted)}</span>
                </div>
                {job.applicationDeadline && (
                  <div className="info-item">
                    <label>Application Deadline</label>
                    <span>{formatDate(job.applicationDeadline)}</span>
                  </div>
                )}
              </div>

              {/* Company Info */}
              <div className="company-info-card">
                <h3>About the Company</h3>
                <div className="company-details">
                  <h4>{job.company}</h4>
                  <p>Posted by: {job.postedByUserId.name}</p>
                </div>
              </div>

              {/* Apply Card */}
              {!isJobOwner && (
                <div className="apply-card">
                  <h3>Interested in this job?</h3>
                  {isAuthenticated ? (
                    <button className="btn btn-primary btn-full-width">
                      Apply Now
                    </button>
                  ) : (
                    <div className="auth-prompt">
                      <p>Sign in to apply for this position</p>
                      <Link to="/login" className="btn btn-primary btn-full-width">
                        Sign In
                      </Link>
                      <p className="small-text">
                        Don't have an account?{' '}
                        <Link to="/register" className="link">
                          Sign up
                        </Link>
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;