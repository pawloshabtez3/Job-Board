// Job routes
const express = require('express');
const { body } = require('express-validator');
const {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getMyJobs
} = require('../controllers/jobController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Validation rules for job creation and updates
const jobValidation = [
  body('title')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Job title must be between 3 and 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Job description must be between 10 and 2000 characters'),
  body('company')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Company name must be between 2 and 100 characters'),
  body('location')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Location must be between 2 and 100 characters'),
  body('jobType')
    .optional()
    .isIn(['full-time', 'part-time', 'contract', 'freelance', 'internship'])
    .withMessage('Invalid job type'),
  body('experienceLevel')
    .optional()
    .isIn(['entry', 'mid', 'senior', 'executive'])
    .withMessage('Invalid experience level'),
  body('salary.min')
    .optional()
    .isNumeric()
    .withMessage('Minimum salary must be a number'),
  body('salary.max')
    .optional()
    .isNumeric()
    .withMessage('Maximum salary must be a number'),
  body('skills')
    .optional()
    .isArray()
    .withMessage('Skills must be an array'),
  body('applicationDeadline')
    .optional()
    .isISO8601()
    .withMessage('Application deadline must be a valid date')
];

// @route   GET /api/jobs
// @desc    Get all jobs with filtering and search
// @access  Public
router.get('/', getJobs);

// @route   GET /api/jobs/my-jobs
// @desc    Get jobs posted by current user
// @access  Private
router.get('/my-jobs', authenticate, getMyJobs);

// @route   GET /api/jobs/:id
// @desc    Get single job by ID
// @access  Public
router.get('/:id', getJobById);

// @route   POST /api/jobs
// @desc    Create a new job
// @access  Private (authenticated users)
router.post('/', authenticate, jobValidation, createJob);

// @route   PUT /api/jobs/:id
// @desc    Update a job
// @access  Private (job owner or admin)
router.put('/:id', authenticate, jobValidation, updateJob);

// @route   DELETE /api/jobs/:id
// @desc    Delete a job
// @access  Private (job owner or admin)
router.delete('/:id', authenticate, deleteJob);

module.exports = router;