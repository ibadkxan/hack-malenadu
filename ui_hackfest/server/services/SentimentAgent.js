const Sentiment = require('sentiment');

class SentimentAgent {
  constructor() {
    this.sentimentAnalyzer = new Sentiment();
  }

  analyze(text) {
    const result = this.sentimentAnalyzer.analyze(text);
    
    // Normalize score (rough approximation to -1.0 to 1.0 range)
    // A score of 0 is neutral. A score around 5 is very positive, -5 is very negative.
    const normalizedScore = Math.max(-1.0, Math.min(1.0, result.comparative));
    
    let emotion = 'Neutral';
    if (normalizedScore > 0.5) emotion = 'Joy';
    else if (normalizedScore > 0.1) emotion = 'Contentment';
    else if (normalizedScore < -0.5) emotion = 'Anger/Frustration';
    else if (normalizedScore < -0.1) emotion = 'Disappointment';

    return {
      score: normalizedScore,
      raw_score: result.score,
      emotion: emotion,
      negative_words: result.negative,
      positive_words: result.positive
    };
  }
}

module.exports = new SentimentAgent();
