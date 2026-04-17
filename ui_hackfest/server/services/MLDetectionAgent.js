const natural = require('natural');

class MLDetectionAgent {
  constructor() {
    this.classifier = new natural.LogisticRegressionClassifier();
    this.isTrained = false;
    this.init();
  }

  init() {
    // Train a basic model with some hardcoded examples for demonstration.
    // In a real app, you would load this from a JSON file or retrain on start.
    this.classifier.addDocument('This product is absolutely amazing and perfect in every way. I love it so much.', 'fake');
    this.classifier.addDocument('Very good very good very good very good.', 'fake');
    this.classifier.addDocument('Best thing ever I highly recommend buy this now fast.', 'fake');
    this.classifier.addDocument('I bought this last week and the battery died after two days. The customer service was okay but I am returning it.', 'real');
    this.classifier.addDocument('Decent quality for the price, though the stitching feels a bit loose on the side.', 'real');
    this.classifier.addDocument('It arrived late. It works fine, but nothing special.', 'real');
    
    this.classifier.train();
    this.isTrained = true;
  }

  analyze(text) {
    if (!this.isTrained) return { fake_probability: 0, ml_classification: 'unknown' };

    const classifications = this.classifier.getClassifications(text);
    // Find the probability of 'fake'
    const fakeClass = classifications.find(c => c.label === 'fake');
    
    const fakeProb = fakeClass ? fakeClass.value : 0;
    
    return {
      fake_probability: fakeProb,
      ml_classification: fakeProb > 0.6 ? 'fake' : 'real'
    };
  }
}

module.exports = new MLDetectionAgent();
