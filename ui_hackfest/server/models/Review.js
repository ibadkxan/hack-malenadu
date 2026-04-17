const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  original_text: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  author_id: { type: String },
  
  // Intelligence Layer Outputs
  intelligence: {
    trust_score: { type: Number, default: 0 }, // 0-100
    fake_probability: { type: Number, default: 0 }, // 0.0 - 1.0
    sentiment_score: { type: Number, default: 0 }, // -1.0 to 1.0 or natural score
    primary_emotion: { type: String },
    risk_level: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH'], default: 'LOW' },
    is_flagged: { type: Boolean, default: false }
  }
}, { timestamps: true });

module.exports = mongoose.model('Review', ReviewSchema);
