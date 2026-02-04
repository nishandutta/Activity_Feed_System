
# Activity Feed & Notification System

Production-style mini activity feed + notifications system (GitHub/LinkedIn-like).

## Features
- Event ingestion with fanout-on-write
- Stable cursor-based feed pagination
- Real-time notifications via SSE
- Polling fallback
- Sliding window analytics
- SQLite in-memory DB (easy local run)

## Run
npm install
node index.js

## Endpoints
POST /events
GET /feed
GET /notifications/stream
GET /notifications
GET /top
