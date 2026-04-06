const express = require('express');
const router = express.Router();
const interviewReportController = require('../controllers/interviewReportController');
const isAuthenticated = require('../middleware/authMiddleware');
const upload = require('../middleware/fileUploadMiddleware');

/**
 * @route POST /api/interview-report
 * @desc Generate an interview report based on resume, self-description, and job description
 * @access private   
 */
router.post('/interview-report', isAuthenticated, upload.single('resume'),interviewReportController.createInterviewReport);

module.exports = router;