# 01 System Blueprint & Data Flow

## Overview
The Review Intelligence Platform is designed to ingest high volumes of raw product reviews and transform them into actionable intelligence using a multi-agent AI architecture.

## Architecture Diagram

```mermaid
graph TD
    %% Frontend Layer
    subgraph Frontend [Presentation Layer - React]
        D[Dashboard UI]
        U[Upload Portal]
        V[Voice Query Interface]
    end

    %% Gateway Layer
    subgraph Gateway [API Gateway - Node.js]
        AG[Express/Apollo Server]
        R[Rate Limiter / Auth]
        Q[Job Queue / Redis]
    end

    %% Intelligence Layer
    subgraph AI_Services [AI Intelligence Layer - Python FastAPI]
        CO[Coordinator / Router]
        W1[Agent Worker Pool 1]
        W2[Agent Worker Pool 2]
    end

    %% Storage Layer
    subgraph Storage [Data & Storage Layer]
        M[(MongoDB - Documents)]
        S3[(AWS S3 / Blob Storage)]
        PG[(PostgreSQL - Relational Meta)]
    end

    %% Flow
    U -->|Raw Data/CSV| AG
    V -->|Voice Input| AG
    D <-->|REST/GraphQL| AG
    AG --> R
    R --> Q
    Q -->|Async Batch Jobs| CO
    CO --> W1
    CO --> W2
    W1 -.->|Read/Write| M
    W2 -.->|Read/Write| M
    AG -.->|Read Intelligence| M
```

## Data Flow
1. **Ingestion**: The React Frontend submits raw reviews (CSV or single entries) to the Node.js API Gateway.
2. **Buffering & Queuing**: The API Gateway authenticates the request and places the payload into a Redis-backed job queue for asynchronous batch processing.
3. **Distribution**: The Python FastAPI AI Services consume batches from the queue. The Coordinator assigns reviews to various Specialized Agents.
4. **Intelligence Extraction**: Agents process the data in parallel (e.g., detecting sarcasm, calculating trust score).
5. **Storage**: The processed "Review DNA" is stored into MongoDB.
6. **Consumption**: The Dashboard UI polls or receives WebSocket updates from the Node.js Gateway to display real-time intelligence to the user.
