const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const candidateController = require('../controllers/candidateController');

// Submit candidate form with multiple file uploads
router.post('/submit', upload.array('documents', 5), candidateController.submitCandidate);

// Get all candidates
router.get('/', candidateController.getAllCandidates);

// Get candidate by ID
router.get('/:id', candidateController.getCandidateById);

module.exports = router;
