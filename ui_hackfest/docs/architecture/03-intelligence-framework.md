# 03 Intelligence & "Review DNA" Framework

## Overview
The platform transcends basic classification by explaining *why* a review matters. This is achieved through the "Review DNA" framework, providing composite scores that drive decision-making.

## Core Metrics & Logic

### 1. Trust Score
Measures the reliability and authenticity of the review.
*   **Components**: Account age, purchase verification, AI Detection score, text-to-rating consistency.
*   **Formula Logic**:
    ```
    Trust_Score = (0.4 * Verification_Multiplier) + 
                  (0.3 * (1 - AI_Probability)) + 
                  (0.2 * Consistency_Index) + 
                  (0.1 * Account_Reputation)
    ```
    *(Yields a score from 0-100)*

### 2. AI Influence Level
Determines if bot networks or LLMs are manipulating the product's perception.
*   **Components**: Burst velocity (how many reviews in X hours), grammatical perfection, lack of specific personal context.
*   **Logic**:
    *   **Low**: `AI_Probability < 0.2` and normal review frequency.
    *   **Moderate**: `AI_Probability > 0.5` or suspicious burst velocity.
    *   **High (Critical)**: `AI_Probability > 0.8` AND part of a high-velocity burst of similar reviews.

### 3. Risk Level
Flags reviews that present a legal, PR, or immediate operational risk.
*   **Components**: Severe negative emotions (anger, disgust), keywords (e.g., "fire", "lawsuit", "injury", "scam"), high virality potential.
*   **Logic**:
    *   If `contains_critical_keywords == true` -> Risk = **High**
    *   If `primary_emotion == "Anger"` AND `actionability_score > 0.8` -> Risk = **Medium**
    *   Otherwise -> Risk = **Low**

### 4. Sentiment Stability
Measures the volatility of sentiment over a rolling window to detect sudden shifts in product quality or perception.
*   **Components**: Standard deviation of sentiment scores over the last 7, 14, and 30 days.
*   **Formula Logic**:
    ```
    Stability_Index = 1 - (Standard_Deviation(Daily_Average_Sentiment) / Max_Possible_Deviation)
    ```
    *High stability means consistent reviews; low stability means erratic feedback indicating a potential supply chain or QA issue.*

### 5. Review DNA Profile
A composite vector representing the review's exact nature:
`{ Trust: 92, Sentiment: "Joy", Sarcasm: 0.05, AI: 0.02, RootCause: "Durability" }`
