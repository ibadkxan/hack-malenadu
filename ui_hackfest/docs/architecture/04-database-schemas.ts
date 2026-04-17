/**
 * 04 Database Schemas (Mongoose/Prisma Outline)
 */

export const ProductSchema = {
  id: "String (UUID)",
  name: "String",
  category: "String",
  overall_trust_score: "Float",
  average_sentiment: "Float",
  created_at: "DateTime"
};

export const ReviewDNASchema = {
  id: "String (UUID)",
  product_id: "String (Ref -> Product)",
  original_text: "String",
  rating: "Int (1-5)",
  
  // Intelligence Layer Outputs
  intelligence: {
    trust_score: "Float (0-100)",
    ai_probability: "Float (0.0-1.0)",
    is_sarcastic: "Boolean",
    sentiment_score: "Float (-1.0 to 1.0)",
    primary_emotion: "String",
    risk_level: "Enum('LOW', 'MEDIUM', 'HIGH')",
    root_cause: {
      category: "String",
      feature_mentioned: "String"
    }
  },
  
  // Metadata
  author_id: "String",
  is_verified_purchase: "Boolean",
  timestamp: "DateTime"
};

export const DashboardSnapshotSchema = {
  id: "String (UUID)",
  date: "Date",
  product_id: "String",
  metrics: {
    average_trust: "Float",
    total_reviews_flagged_ai: "Int",
    sentiment_stability_index: "Float",
    top_root_cause_negative: "String"
  }
};
