# 05 API Contracts

## Overview
RESTful API contracts detailing the integration between the Frontend, Gateway, and AI Services.

### 1. Upload Reviews Endpoint
*   **URL**: `POST /api/v1/reviews/ingest`
*   **Description**: Accepts an array of raw reviews for processing.
*   **Payload**:
    ```json
    {
      "product_id": "prod_89237",
      "reviews": [
        {
          "text": "The battery died after 2 hours. Terrible.",
          "rating": 1,
          "author_id": "user_112",
          "timestamp": "2023-10-21T14:00:00Z"
        }
      ]
    }
    ```
*   **Response**: `202 Accepted` - Returns a `batch_id` for tracking processing status.

### 2. Dashboard Fetch Endpoint
*   **URL**: `GET /api/v1/dashboard/intelligence?product_id={id}&timeframe=7d`
*   **Description**: Retrieves aggregated Review DNA metrics for the UI.
*   **Response**: `200 OK`
    ```json
    {
      "overview": {
        "average_trust_score": 85.4,
        "sentiment_stability": 0.92,
        "critical_risk_count": 2
      },
      "emotion_distribution": {
        "Joy": 45, "Frustration": 12, "Confusion": 5
      },
      "root_causes": [
        { "category": "Battery Life", "impact": -0.8, "frequency": 15 }
      ]
    }
    ```

### 3. Voice Query Routing Endpoint
*   **URL**: `POST /api/v1/voice/query`
*   **Description**: Accepts a voice transcript and returns structured dashboard filters or data.
*   **Payload**:
    ```json
    {
      "transcript": "Show me all high risk reviews mentioning the battery from last week."
    }
    ```
*   **Response**: `200 OK`
    ```json
    {
      "intent": "filter_dashboard",
      "applied_filters": {
        "risk_level": "HIGH",
        "keyword": "battery",
        "date_range": "last_7_days"
      },
      "summary_response_text": "I've filtered the dashboard to show high risk reviews regarding the battery from the past 7 days. There are 4 matching results."
    }
    ```
