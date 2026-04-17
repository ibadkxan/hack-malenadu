# 06 High-End UI/UX Dashboard Strategy

## Design Aesthetics & Vibe
*   **Inspiration**: Stripe (clean data density), Linear (speed and keyboard navigation), Vercel (dark mode elegance).
*   **Color Palette**: Deep dark mode (`#0A0A0A` background) with neon accents for intelligence signals (Emerald for Trust, Crimson for Risk, Amethyst for AI Probability).
*   **Typography**: Inter or Geist for precise data reading; monospace for IDs and raw metrics.
*   **Micro-interactions**: Smooth transitions between data views, skeleton loaders for AI processing states, and hover-to-reveal tooltips for complex formulas.

## Core Visual Components

### 1. The "Review DNA" Profiler Card
*   **Use Case**: Drilling down into a single review.
*   **Visuals**: Instead of just showing the text, the card visually highlights segments of the text. 
    *   *Red highlight* for sarcastic phrases.
    *   *Purple highlight* for AI-generated patterns.
*   **Layout**: A radar chart showing the DNA vector (Trust, Sentiment, Authenticity, Clarity) next to the raw text.

### 2. The "Trust & Risk" Heatmap
*   **Use Case**: Macro-level view of product health over time.
*   **Visuals**: A calendar-like heatmap (similar to GitHub contributions) but color-coded by Risk Level or AI Influence. Hovering over a dark red node reveals the exact anomaly (e.g., "Surge in bot reviews detected on Oct 12").

### 3. Root Cause Galaxy Chart (Bubble Chart)
*   **Use Case**: Understanding what features are driving sentiment.
*   **Visuals**: Floating bubbles where the size represents frequency of mention, and color represents sentiment (green to red). Clicking a bubble (e.g., "Customer Service") instantly filters the data grid below.

### 4. Voice Command Interface (The "Intelligence Orb")
*   **Use Case**: Executing complex queries without clicking multiple dropdowns.
*   **Visuals**: A sleek, glowing orb or minimal input bar at the bottom center (Command-K style). When active, it features a fluid audio waveform animation. Responses are rendered as instant dashboard filter applications accompanied by a brief text summary.
