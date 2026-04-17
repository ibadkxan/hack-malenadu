const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Review = require('../models/Review');
const Product = require('../models/Product');
const HeuristicsAgent = require('../services/HeuristicsAgent');
const SentimentAgent = require('../services/SentimentAgent');
const MLDetectionAgent = require('../services/MLDetectionAgent');

router.post('/', async (req, res) => {
  try {
    const { product_id, reviews } = req.body;

    if (!product_id || !Array.isArray(reviews)) {
      return res.status(400).json({ error: 'Missing product_id or reviews array' });
    }

    // Process all reviews concurrently
    const processedReviews = await Promise.all(reviews.map(async (rev) => {
      const { text, rating, author_id } = rev;
      
      // Run the 3 agents
      const heuristicsRes = HeuristicsAgent.analyze(text);
      const sentimentRes = SentimentAgent.analyze(text);
      const mlRes = MLDetectionAgent.analyze(text);

      // Calculate composite Review DNA
      const fake_prob = Math.min(1.0, heuristicsRes.spam_score + mlRes.fake_probability);
      const trust_score = Math.max(0, 100 - (fake_prob * 100));
      
      // Determine Risk Level
      let risk_level = 'LOW';
      if (sentimentRes.score < -0.6 || heuristicsRes.heuristics_flags.length > 2) risk_level = 'MEDIUM';
      if (sentimentRes.score < -0.8 && fake_prob < 0.3) risk_level = 'HIGH'; // Real, very angry review

      return {
        // For demo purposes, we allow string product_id if not valid ObjectId, 
        // but in real app we ensure product exists. Here we generate random objectId if needed
        product_id: mongoose.isValidObjectId(product_id) ? product_id : new mongoose.Types.ObjectId(),
        original_text: text,
        rating: rating || 3,
        author_id: author_id || 'anonymous',
        intelligence: {
          trust_score: Math.round(trust_score),
          fake_probability: parseFloat(fake_prob.toFixed(2)),
          sentiment_score: parseFloat(sentimentRes.score.toFixed(2)),
          primary_emotion: sentimentRes.emotion,
          risk_level,
          is_flagged: risk_level === 'HIGH' || fake_prob > 0.8
        }
      };
    }));

    // Save to database
    const savedReviews = await Review.insertMany(processedReviews);

    res.status(200).json({
      message: 'Reviews processed successfully',
      processed_count: savedReviews.length,
      data: savedReviews
    });
  } catch (error) {
    console.error('Error analyzing reviews:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
