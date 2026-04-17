/**
 * Rule-based checks for caps, length, repetitive spam
 */
class HeuristicsAgent {
  static analyze(text) {
    let spamScore = 0;
    const flags = [];

    // Check for excessive ALL CAPS
    const upperCaseChars = text.replace(/[^A-Z]/g, '').length;
    const totalChars = text.replace(/[^A-Za-z]/g, '').length;
    
    if (totalChars > 0 && (upperCaseChars / totalChars) > 0.6) {
      spamScore += 0.3;
      flags.push('EXCESSIVE_CAPS');
    }

    // Check for extreme brevity
    if (text.length < 15) {
      spamScore += 0.2;
      flags.push('TOO_SHORT');
    }

    // Check for excessive punctuation (e.g., !!!!!)
    if (/[!?]{4,}/.test(text)) {
      spamScore += 0.2;
      flags.push('EXCESSIVE_PUNCTUATION');
    }

    // Check for repetitive characters
    if (/(.)\1{4,}/.test(text)) {
      spamScore += 0.4;
      flags.push('REPETITIVE_CHARS');
    }

    return {
      spam_score: Math.min(spamScore, 1.0),
      heuristics_flags: flags
    };
  }
}

module.exports = HeuristicsAgent;
