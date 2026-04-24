const pdf = require('pdf-parse');
const Analysis = require('../models/Analysis');
const axios = require('axios');

const analyzeResume = async (req, res) => {
  try {
    let resumeText = '';
    let fileName = 'Manual Text Input';

    if (req.file) {
      fileName = req.file.originalname;
      const data = await pdf(req.file.buffer);
      resumeText = data.text;
    } else if (req.body.text) {
      resumeText = req.body.text;
    }

    if (!resumeText.trim()) {
      return res.status(400).json({ error: 'No resume text provided' });
    }

    // Call the Python AI Microservice
    let aiResponse;
    try {
      aiResponse = await axios.post('http://localhost:5001/api/generate', {
        text: resumeText
      });
    } catch (apiErr) {
      console.error('Python AI Service Error:', apiErr.message);
      const pythonError = apiErr.response?.data?.error || 'Failed to communicate with Python AI Service';
      return res.status(500).json({ error: `AI Service Error: ${pythonError}` });
    }

    const analysisResult = aiResponse.data.data;

    const MONGODB_URI = process.env.MONGODB_URI;
    let savedAnalysis = null;
    if (MONGODB_URI) {
      savedAnalysis = new Analysis({
        fileName,
        originalText: resumeText,
        userId: req.user ? req.user.id : null,
        ...analysisResult
      });
      await savedAnalysis.save();
    }

    res.json({
      success: true,
      data: {
        id: savedAnalysis ? savedAnalysis._id : null,
        fileName,
        originalText: resumeText,
        ...analysisResult
      }
    });

  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: error.message || 'An error occurred during analysis' });
  }
};

const getHistory = async (req, res) => {
  try {
    const MONGODB_URI = process.env.MONGODB_URI;
    if (!MONGODB_URI) {
      return res.json({ success: true, data: [], message: 'Database not configured' });
    }

    // Filter by user if authenticated
    const query = req.user ? { userId: req.user.id } : {};
    const history = await Analysis.find(query).sort({ createdAt: -1 }).select('-originalText');
    res.json({ success: true, data: history });
  } catch (error) {
    console.error('History fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
};

const generateCoverLetter = async (req, res) => {
  try {
    const { text, targetRole, targetCompany } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Resume text is required' });
    }

    const aiResponse = await axios.post('http://localhost:5001/api/cover-letter', {
      text,
      targetRole,
      targetCompany
    });

    res.json(aiResponse.data);
  } catch (error) {
    console.error('Cover letter generation error:', error.message);
    const pythonError = error.response?.data?.error || 'Failed to generate cover letter';
    res.status(500).json({ error: pythonError });
  }
};

const parseResume = async (req, res) => {
  try {
    const { text, suggestions } = req.body;
    if (!text) return res.status(400).json({ error: 'Resume text is required' });

    const aiResponse = await axios.post('http://localhost:5001/api/parse-resume', { text, suggestions: suggestions || [] });
    res.json(aiResponse.data);
  } catch (error) {
    console.error('Parse resume error:', error.message);
    res.status(500).json({ error: error.response?.data?.error || 'Failed to parse resume' });
  }
};

module.exports = {
  analyzeResume,
  getHistory,
  generateCoverLetter,
  parseResume
};
