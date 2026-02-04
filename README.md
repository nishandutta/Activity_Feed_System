
# Activity Feed & Notifications System

## Overview
Mini GitHub/LinkedIn-style activity feed with real-time notifications.

## Structure
```
/backend   → Evaluation focus (APIs, SSE, analytics, scaling)
/frontend  → Optional demo UI 
```

## Backend Features
- Event ingestion with fanout-on-write
- Stable cursor-based feed pagination
- Real-time notifications (SSE)
- Polling fallback
- Sliding-window analytics
- Designed for high read throughput

## Run Backend
```bash
cd backend
npm install
node index.js
```

## APIs
- POST /events
- GET /feed
- GET /notifications/stream
- GET /notifications
- GET /top

---
