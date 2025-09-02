// Dashboard page for users to manage their jobs
import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { jobsAPI, handleApiError } from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const Dashboard = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const {
    data: jobsData,
    isLoading,
    error
  } = useQuery('myJobs', jobsAPI.getMyJobs);

  const deleteJobMutation = useMutation(jobsAPI.deleteJob, {
    onSuccess: () => {
      queryClient.invalidateQueries('myJobs');
    },
  });

  const handleDeleteJob = async (jobId, jobTitle) => {
    if (window.confirm(`Are you sure you want to delete "${jobTitle}"?`)) {
      try {
        await deleteJobMutation.mutateAsync(jobId);
        alert('Job deleted successfully!');
      } catch (error) {
        alert('Error deleting job: ' + handleApiError(error));
      }
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Error Loading Dashboard</h2>
        <p>{handleApiError(error)}</p>
      </div>
    );
  }

  const jobs = jobsData?.jobs || [];

  return (
    <div className="dashboard-page">
      <div className="container">
        {/* Dashboard Header */}
        <div className="dashboard-header">
          <div>
            <h1>Welcome back, {user?.name}!</h1>
            <p>Manage your job postings and profile</p>
          </div>
          <Link to="/create-job" className="btn btn-primary">
            Post New Job
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Jobs Posted</h3>
            <div className="stat-number">{jobs.length}</div>
          </div>
          <div className="stat-card">
            <h3>Active Jobs</h3>
            <div className="stat-number">
              {jobs.filter(job => job.isActive).length}
            </div>
          </div>
          <div className="stat-card">
            <h3>Total Applications</h3>
            <div className="stat-number">
              {jobs.reduce((total, job) => total + (job.applicationsCount || 0), 0)}
            </div>
          </div>
        </div>

        {/* Jobs Section */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Your Job Postings</h2>
            <Link to="/create-job" className="btn btn-outline">
              Add New Job
            </Link>
          </div>

          {jobs.length > 0 ? (
            <div className="jobs-table">
              <div className="table-header">
                <div className="col-title">Job Title</div>
                <div className="col-location">Location</div>
                <div className="col-posted">Posted</div>
                <div className="col-status">Status</div>
                <div className="col-actions">Actions</div>
              </div>
              
              {jobs.map((job) => (
                <div key={job._id} className="table-row">
                  <div className="col-title">
                    <Link to={`/jobs/${job._id}`} className="job-title-link">
                      {job.title}
                    </Link>
                    <div className="job-company">{job.company}</div>
                  </div>
                  <div className="col-location">{job.location}</div>
                  <div className="col-posted">{formatDate(job.datePosted)}</div>
                  <div className="col-status">
                    <span className={`status ${job.isActive ? 'active' : 'inactive'}`}>
                      {job.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <div className="col-actions">
                    <Link 
                      to={`/jobs/${job._id}`}
                      className="btn btn-sm btn-outline"
                    >
                      View
                    </Link>
                    <Link 
                      to={`/edit-job/${job._id}`}
                      className="btn btn-sm btn-outline"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDeleteJob(job._id, job.title)}
                      className="btn btn-sm btn-danger"
                      disabled={deleteJobMutation.isLoading}
                    >
                      {deleteJobMutation.isLoading ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No Jobs Posted Yet</h3>
              <p>Start by posting your first job to attract top talent.</p>
              <Link to="/create-job" className="btn btn-primary">
                Post Your First Job
              </Link>
            </div>
          )}
        </div>

        {/* Profile Section */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Profile Information</h2>
          </div>
          
          <div className="profile-card">
            <div className="profile-info">
              <div className="info-row">
                <label>Name:</label>
                <span>{user?.name}</span>
              </div>
              <div className="info-row">
                <label>Email:</label>
                <span>{user?.email}</span>
              </div>
              <div className="info-row">
                <label>Role:</label>
                <span className="capitalize">{user?.role}</span>
              </div>
              {user?.company && (
                <div className="info-row">
                  <label>Company:</label>
                  <span>{user.company}</span>
                </div>
              )}
              <div className="info-row">
                <label>Member Since:</label>
                <span>{formatDate(user?.createdAt)}</span>
              </div>
            </div>
            <div className="profile-actions">
              <button className="btn btn-outline">
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;