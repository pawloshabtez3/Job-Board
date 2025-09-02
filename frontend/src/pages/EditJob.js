// Edit job page
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from 'react-query';
import { jobsAPI, handleApiError } from '../services/api';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    company: '',
    location: '',
    jobType: 'full-time',
    experienceLevel: 'mid',
    salary: {
      min: '',
      max: '',
      currency: 'USD'
    },
    skills: [],
    applicationDeadline: '',
    isActive: true
  });
  const [currentSkill, setCurrentSkill] = useState('');
  const [errors, setErrors] = useState({});

  // Fetch job data
  const {
    data: job,
    isLoading: jobLoading,
    error: jobError
  } = useQuery(
    ['job', id],
    () => jobsAPI.getJobById(id),
    {
      enabled: !!id,
      onSuccess: (data) => {
        // Populate form with job data
        setFormData({
          title: data.title || '',
          description: data.description || '',
          company: data.company || '',
          location: data.location || '',
          jobType: data.jobType || 'full-time',
          experienceLevel: data.experienceLevel || 'mid',
          salary: {
            min: data.salary?.min?.toString() || '',
            max: data.salary?.max?.toString() || '',
            currency: data.salary?.currency || 'USD'
          },
          skills: data.skills || [],
          applicationDeadline: data.applicationDeadline 
            ? new Date(data.applicationDeadline).toISOString().split('T')[0] 
            : '',
          isActive: data.isActive !== undefined ? data.isActive : true
        });
      }
    }
  );

  const updateJobMutation = useMutation(
    (jobData) => jobsAPI.updateJob(id, jobData),
    {
      onSuccess: (data) => {
        navigate(`/jobs/${data.job._id}`);
      },
      onError: (error) => {
        const errorMessage = handleApiError(error);
        setErrors({ submit: errorMessage });
      }
    }
  );

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.startsWith('salary.')) {
      const salaryField = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        salary: {
          ...prev.salary,
          [salaryField]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }

    // Clear field error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (currentSkill.trim() && !formData.skills.includes(currentSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, currentSkill.trim()]
      }));
      setCurrentSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Job title is required';
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Job title must be at least 3 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Job description is required';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Job description must be at least 10 characters';
    }

    if (!formData.company.trim()) {
      newErrors.company = 'Company name is required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Job location is required';
    }

    if (formData.salary.min && formData.salary.max) {
      if (parseInt(formData.salary.min) >= parseInt(formData.salary.max)) {
        newErrors.salary = 'Maximum salary must be greater than minimum salary';
      }
    }

    if (formData.applicationDeadline) {
      const deadline = new Date(formData.applicationDeadline);
      const today = new Date();
      if (deadline <= today) {
        newErrors.applicationDeadline = 'Application deadline must be in the future';
      }
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    // Prepare data for submission
    const jobData = {
      ...formData,
      salary: {
        min: formData.salary.min ? parseInt(formData.salary.min) : undefined,
        max: formData.salary.max ? parseInt(formData.salary.max) : undefined,
        currency: formData.salary.currency
      }
    };

    // Remove empty salary object if no values
    if (!jobData.salary.min && !jobData.salary.max) {
      delete jobData.salary;
    }

    // Remove empty application deadline
    if (!jobData.applicationDeadline) {
      delete jobData.applicationDeadline;
    }

    setErrors({});
    updateJobMutation.mutate(jobData);
  };

  if (jobLoading) {
    return <LoadingSpinner message="Loading job details..." />;
  }

  if (jobError) {
    return (
      <div className="error-container">
        <h2>Error Loading Job</h2>
        <p>{handleApiError(jobError)}</p>
        <button onClick={() => navigate('/dashboard')} className="btn btn-primary">
          Back to Dashboard
        </button>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="error-container">
        <h2>Job Not Found</h2>
        <p>The job you're trying to edit doesn't exist.</p>
        <button onClick={() => navigate('/dashboard')} className="btn btn-primary">
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="edit-job-page">
      <div className="container">
        <div className="page-header">
          <h1>Edit Job Posting</h1>
          <p>Update your job posting details</p>
        </div>

        <form onSubmit={handleSubmit} className="job-form">
          {errors.submit && (
            <div className="alert alert-error">
              {errors.submit}
            </div>
          )}

          {/* Job Status */}
          <div className="form-section">
            <h2>Job Status</h2>
            
            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleInputChange}
                  disabled={updateJobMutation.isLoading}
                />
                <span className="checkmark"></span>
                Active (Job is visible to job seekers)
              </label>
            </div>
          </div>

          {/* Basic Information */}
          <div className="form-section">
            <h2>Basic Information</h2>
            
            <div className="form-group">
              <label htmlFor="title">Job Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className={`form-input ${errors.title ? 'error' : ''}`}
                placeholder="e.g. Senior Software Engineer"
                disabled={updateJobMutation.isLoading}
              />
              {errors.title && <span className="error-text">{errors.title}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="company">Company Name *</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                className={`form-input ${errors.company ? 'error' : ''}`}
                placeholder="e.g. Tech Corp Inc."
                disabled={updateJobMutation.isLoading}
              />
              {errors.company && <span className="error-text">{errors.company}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="location">Location *</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className={`form-input ${errors.location ? 'error' : ''}`}
                placeholder="e.g. San Francisco, CA or Remote"
                disabled={updateJobMutation.isLoading}
              />
              {errors.location && <span className="error-text">{errors.location}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="jobType">Job Type</label>
                <select
                  id="jobType"
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleInputChange}
                  className="form-select"
                  disabled={updateJobMutation.isLoading}
                >
                  <option value="full-time">Full Time</option>
                  <option value="part-time">Part Time</option>
                  <option value="contract">Contract</option>
                  <option value="freelance">Freelance</option>
                  <option value="internship">Internship</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="experienceLevel">Experience Level</label>
                <select
                  id="experienceLevel"
                  name="experienceLevel"
                  value={formData.experienceLevel}
                  onChange={handleInputChange}
                  className="form-select"
                  disabled={updateJobMutation.isLoading}
                >
                  <option value="entry">Entry Level</option>
                  <option value="mid">Mid Level</option>
                  <option value="senior">Senior Level</option>
                  <option value="executive">Executive</option>
                </select>
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div className="form-section">
            <h2>Job Description</h2>
            
            <div className="form-group">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className={`form-textarea ${errors.description ? 'error' : ''}`}
                placeholder="Describe the job responsibilities, requirements, and benefits..."
                rows="8"
                disabled={updateJobMutation.isLoading}
              />
              {errors.description && <span className="error-text">{errors.description}</span>}
            </div>
          </div>

          {/* Compensation */}
          <div className="form-section">
            <h2>Compensation</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="salary.min">Minimum Salary</label>
                <input
                  type="number"
                  id="salary.min"
                  name="salary.min"
                  value={formData.salary.min}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="50000"
                  min="0"
                  disabled={updateJobMutation.isLoading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="salary.max">Maximum Salary</label>
                <input
                  type="number"
                  id="salary.max"
                  name="salary.max"
                  value={formData.salary.max}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="80000"
                  min="0"
                  disabled={updateJobMutation.isLoading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="salary.currency">Currency</label>
                <select
                  id="salary.currency"
                  name="salary.currency"
                  value={formData.salary.currency}
                  onChange={handleInputChange}
                  className="form-select"
                  disabled={updateJobMutation.isLoading}
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="CAD">CAD</option>
                  <option value="AUD">AUD</option>
                </select>
              </div>
            </div>
            {errors.salary && <span className="error-text">{errors.salary}</span>}
          </div>

          {/* Skills */}
          <div className="form-section">
            <h2>Required Skills</h2>
            
            <div className="skills-input">
              <div className="form-group">
                <label htmlFor="currentSkill">Add Skills</label>
                <div className="skill-input-group">
                  <input
                    type="text"
                    id="currentSkill"
                    value={currentSkill}
                    onChange={(e) => setCurrentSkill(e.target.value)}
                    className="form-input"
                    placeholder="e.g. JavaScript, React, Node.js"
                    disabled={updateJobMutation.isLoading}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleAddSkill(e);
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="btn btn-outline"
                    disabled={updateJobMutation.isLoading}
                  >
                    Add
                  </button>
                </div>
              </div>
              
              {formData.skills.length > 0 && (
                <div className="skills-list">
                  {formData.skills.map((skill, index) => (
                    <span key={index} className="skill-tag">
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="skill-remove"
                        disabled={updateJobMutation.isLoading}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Application Deadline */}
          <div className="form-section">
            <h2>Application Details</h2>
            
            <div className="form-group">
              <label htmlFor="applicationDeadline">Application Deadline (Optional)</label>
              <input
                type="date"
                id="applicationDeadline"
                name="applicationDeadline"
                value={formData.applicationDeadline}
                onChange={handleInputChange}
                className={`form-input ${errors.applicationDeadline ? 'error' : ''}`}
                disabled={updateJobMutation.isLoading}
              />
              {errors.applicationDeadline && <span className="error-text">{errors.applicationDeadline}</span>}
            </div>
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate(`/jobs/${id}`)}
              className="btn btn-outline"
              disabled={updateJobMutation.isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={updateJobMutation.isLoading}
            >
              {updateJobMutation.isLoading ? 'Updating Job...' : 'Update Job'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditJob;