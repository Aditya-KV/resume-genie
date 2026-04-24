const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  fileName: { type: String, default: 'Manual Text Input' },
  originalText: { type: String, required: true },
  
  // Dashboard Metrics
  overallScore: { type: Number, required: true },
  
  radarChart: {
    leadership: Number,
    productDesign: Number,
    strategy: Number,
    research: Number,
    aiMl: Number
  },
  
  skillAlignment: [{
    name: String,
    score: Number
  }],
  
  keyStrengths: [{
    title: String,
    description: String
  }],
  
  aiRecommendations: [{
    title: String,
    description: String
  }],

  // Feedback Metrics
  keywords: {
    detected: Number,
    total: Number
  },
  
  impactMetrics: {
    missingBlocks: Number,
    totalBlocks: Number
  },
  
  experienceSuggestions: [{
    originalText: String,
    suggestedText: String,
    reason: String
  }],

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Analysis', analysisSchema);
