const express = require('express');
const router = express.Router();
const multer = require('multer');
const { analyzeResume, getHistory, generateCoverLetter, parseResume } = require('../controllers/resumeController');
const authMiddleware = require('../middleware/authMiddleware');

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Routes
router.post('/analyze', authMiddleware, upload.single('resume'), analyzeResume);
router.get('/history', authMiddleware, getHistory);
router.post('/cover-letter', authMiddleware, generateCoverLetter);
router.post('/parse-resume', authMiddleware, parseResume);

module.exports = router;
