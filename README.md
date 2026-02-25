# AI Ticket Triage System

An AI-powered ticket classification system built with:

- React (Vite) – Frontend
- Node.js + Express – Backend
- MongoDB – Database
- Docker & Docker Compose – Containerization
- Jest for Backend Testing
- TanStack Query for Data Fetching and Posting Data

The system analyzes support tickets and automatically assigns:
- Category
- Priority
- Confidence score

---

 Features

- Submit support tickets
- Automatic classification using rule-based AI logic
- Priority detection (Low / Medium / High)
- Confidence scoring
- Persistent MongoDB storage
- Fully Dockerized architecture

---

#  Architecture

Frontend (React)
        ↓
Backend (Node + Express)
        ↓
MongoDB (Docker Volume Persistent Storage)

All services are managed using Docker Compose.

---

#  Running the Project (Docker Recommended)

## 1️1 Clone Repository

```bash
git clone <your-repo-url>
cd assignment
```

## 2️2 Run Using Docker Compose

```bash
docker compose up --build
```

## 3️3 Access Application

Frontend:
http://localhost:3000

Backend API:
http://localhost:5000

MongoDB:
localhost:27017

---

#  Stop the Project

```bash
docker compose down
```

To remove volumes (delete database data):

```bash
docker compose down -v
```

---

#  Running Without Docker (Optional)

## Backend

```bash
cd backend
npm install
npm run dev
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

---

#  AI Logic Design Notes

This project uses a rule-based classification system:

- Keywords are mapped to categories
- Keyword matches determine classification
- Priority is determined based on critical keyword presence
- Confidence score is calculated as:

confidence = matched_keywords / total_keywords

Example Output:

```json
{
  "category": "Billing",
  "priority": "High",
  "confidence": 0.82
}
```

---

#  Frontend Design Decisions

- Built using Vite + React for fast development
- Tailwind CSS for modern UI styling
- Responsive layout

#  Docker Design Notes

Each service has its own container:

- mongo → Database
- backend → API server
- frontend → Static UI

#  Test run command

```bash
npm test
```


# 📜 License

MIT License