// Job card component for displaying job listings
import React from 'react';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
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

  return (
    <div className="job-card">
      <div className="job-card-header">
        <h3 className="job-title">
          <Link to={`/jobs/${job._id}`}>{job.title}</Link>
        </h3>
        <span className={`job-type ${job.jobType}`}>
          {job.jobType}
        </span>
      </div>
      
      <div className="job-company">
        <strong>{job.company}</strong>
      </div>
      
      <div className="job-location">
        📍 {job.location}
      </div>
      
      <div className="job-description">
        <p>{job.description.slice(0, 150)}...</p>
      </div>
      
      <div className="job-details">
        <div className="job-salary">
          💰 {formatSalary(job.salary)}
        </div>
        <div className="job-experience">
          📊 {job.experienceLevel} level
        </div>
      </div>
      
      {job.skills && job.skills.length > 0 && (
        <div className="job-skills">
          {job.skills.slice(0, 3).map((skill, index) => (
            <span key={index} className="skill-tag">
              {skill}
            </span>
          ))}
          {job.skills.length > 3 && (
            <span className="skill-tag more">
              +{job.skills.length - 3} more
            </span>
          )}
        </div>
      )}
      
      <div className="job-footer">
        <div className="job-posted">
          Posted {formatDate(job.datePosted)}
        </div>
        <Link to={`/jobs/${job._id}`} className="btn btn-primary btn-sm">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default JobCard;