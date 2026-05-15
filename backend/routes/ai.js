const express = require('express');
const mongoose = require('mongoose');
const { analyzeCodeWithGemini } = require('../services/gemini');
const Analysis = require('../models/Analysis');
const router = express.Router();

router.post('/analyze-code', async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }

    const analysis = await analyzeCodeWithGemini(code);
    
    // Save to DB if MongoDB is connected
    if (mongoose.connection.readyState === 1) {
      try {
        const newRecord = new Analysis({
          original_code: code,
          ...analysis
        });
        await newRecord.save();
        analysis._id = newRecord._id;
      } catch (dbError) {
        console.error("Failed to save to database:", dbError);
      }
    }

    res.json(analysis);
  } catch (error) {
    console.error("Error analyzing code:", error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

router.post('/improve-code', async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }

    const analysis = await analyzeCodeWithGemini(code);
    res.json({ improved_code: analysis.improved_code });
  } catch (error) {
    console.error("Error improving code:", error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

router.post('/explain-code', async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) {
      return res.status(400).json({ error: 'Code is required' });
    }

    const analysis = await analyzeCodeWithGemini(code);
    res.json({ explanation: analysis.explanation, learning_topics: analysis.learning_topics });
  } catch (error) {
    console.error("Error explaining code:", error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

router.get('/history', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'Database not connected' });
    }
    
    const history = await Analysis.find().sort({ createdAt: -1 }).limit(50);
    res.json(history);
  } catch (error) {
    console.error("Error fetching history:", error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
