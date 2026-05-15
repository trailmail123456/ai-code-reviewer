const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  original_code: {
    type: String,
    required: true
  },
  language_detected: {
    type: String,
    default: 'Unknown'
  },
  difficulty: {
    type: String
  },
  summary: {
    type: String
  },
  issues: [{
    type: { type: String }, // 'bug', 'performance', 'security', 'style'
    description: String,
    line_hint: String
  }],
  improved_code: {
    type: String
  },
  explanation: {
    type: String
  },
  learning_topics: [String],
  confidence: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Analysis', analysisSchema);
