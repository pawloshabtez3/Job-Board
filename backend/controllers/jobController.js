// Job controllers for CRUD operations
const { validationResult } = require('express-validator');
const Job = require('../models/Job');
const User = require('../models/User');

// @desc    Get all jobs with search and filtering
// @route   GET /api/jobs
// @access  Public
const getJobs = async (req, res) => {
  try {
    const {
      search,
      location,
      company,
      jobType,
      experienceLevel,
      salaryMin,
      salaryMax,
      page = 1,
      limit = 10,
      sortBy = 'datePosted',
      sortOrder = 'desc'
    } = req.query;

    // Build search query
    let query = { isActive: true };

    // Text search across multiple fields
    if (search) {
      query.$text = { $search: search };
    }

    // Filter by location
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    // Filter by company
    if (company) {
      query.company = { $regex: company, $options: 'i' };
    }

    // Filter by job type
    if (jobType) {
      query.jobType = jobType;
    }

    // Filter by experience level
    if (experienceLevel) {
      query.experienceLevel = experienceLevel;
    }

    // Filter by salary range
    if (salaryMin || salaryMax) {
      query['salary.min'] = {};
      if (salaryMin) query['salary.min'].$gte = parseInt(salaryMin);
      if (salaryMax) query['salary.max'].$lte = parseInt(salaryMax);
    }

    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Sort options
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

    // Execute query
    const jobs = await Job.find(query)
      .populate('postedByUserId', 'name company')
      .sort(sortOptions)
      .skip(skip)
      .limit(limitNum);

    // Get total count for pagination
    const total = await Job.countDocuments(query);

    res.json({
      jobs,
      pagination: {
        current: pageNum,
        pages: Math.ceil(total / limitNum),
        total,
        hasNext: pageNum < Math.ceil(total / limitNum),
        hasPrev: pageNum > 1
      }
    });
  } catch (error) {
    console.error('Get jobs error:', error);
    res.status(500).json({ 
      message: 'Error fetching jobs', 
      error: error.message 
    });
  }
};

// @desc    Get single job by ID
// @route   GET /api/jobs/:id
// @access  Public
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('postedByUserId', 'name email company');

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.json(job);
  } catch (error) {
    console.error('Get job by ID error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid job ID format' });
    }
    res.status(500).json({ 
      message: 'Error fetching job', 
      error: error.message 
    });
  }
};

// @desc    Create new job
// @route   POST /api/jobs
// @access  Private (authenticated users)
const createJob = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const {
      title,
      description,
      company,
      location,
      salary,
      jobType,
      experienceLevel,
      skills,
      applicationDeadline
    } = req.body;

    // Create job data
    const jobData = {
      title,
      description,
      company,
      location,
      postedByUserId: req.user._id
    };

    // Add optional fields if provided
    if (salary) jobData.salary = salary;
    if (jobType) jobData.jobType = jobType;
    if (experienceLevel) jobData.experienceLevel = experienceLevel;
    if (skills) jobData.skills = skills;
    if (applicationDeadline) jobData.applicationDeadline = applicationDeadline;

    const job = new Job(jobData);
    await job.save();

    // Populate the created job
    await job.populate('postedByUserId', 'name company');

    res.status(201).json({
      message: 'Job created successfully',
      job
    });
  } catch (error) {
    console.error('Create job error:', error);
    res.status(500).json({ 
      message: 'Error creating job', 
      error: error.message 
    });
  }
};

// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Private (job owner or admin)
const updateJob = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user owns the job or is admin
    if (job.postedByUserId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this job' });
    }

    // Update job with new data
    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('postedByUserId', 'name company');

    res.json({
      message: 'Job updated successfully',
      job: updatedJob
    });
  } catch (error) {
    console.error('Update job error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid job ID format' });
    }
    res.status(500).json({ 
      message: 'Error updating job', 
      error: error.message 
    });
  }
};

// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Private (job owner or admin)
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user owns the job or is admin
    if (job.postedByUserId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this job' });
    }

    await Job.findByIdAndDelete(req.params.id);

    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    console.error('Delete job error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid job ID format' });
    }
    res.status(500).json({ 
      message: 'Error deleting job', 
      error: error.message 
    });
  }
};

// @desc    Get jobs posted by current user
// @route   GET /api/jobs/my-jobs
// @access  Private
const getMyJobs = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const jobs = await Job.find({ postedByUserId: req.user._id })
      .sort({ datePosted: -1 })
      .skip(skip)
      .limit(limitNum)
      .populate('postedByUserId', 'name company');

    const total = await Job.countDocuments({ postedByUserId: req.user._id });

    res.json({
      jobs,
      pagination: {
        current: pageNum,
        pages: Math.ceil(total / limitNum),
        total,
        hasNext: pageNum < Math.ceil(total / limitNum),
        hasPrev: pageNum > 1
      }
    });
  } catch (error) {
    console.error('Get my jobs error:', error);
    res.status(500).json({ 
      message: 'Error fetching your jobs', 
      error: error.message 
    });
  }
};

module.exports = {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getMyJobs
};