# 🚀 DecisionLens AI

## AI-Powered Decision Intelligence Platform

DecisionLens AI is a full-stack AI SaaS application that transforms unstructured business conversations, meeting notes, stakeholder feedback, and operational discussions into actionable business intelligence.

The platform helps organizations identify risks, opportunities, recommendations, and key decision points automatically using Large Language Models (LLMs).

---

## Business Problem

Organizations generate large amounts of unstructured information through:

- Team meetings
- Stakeholder discussions
- Customer feedback
- Project reviews
- Operational reports

Decision-makers often spend significant time manually reviewing documents before taking action.

This process is:

- Time-consuming
- Inconsistent
- Difficult to scale
- Prone to missed insights

DecisionLens AI automates this process by transforming raw conversations into decision-ready intelligence.

---

## Solution

DecisionLens AI uses Artificial Intelligence to:

✅ Analyze business conversations

✅ Extract actionable insights

✅ Identify risks and opportunities

✅ Generate executive summaries

✅ Highlight recommendations

✅ Support data-driven decision making

---

## Key Features

### AI Insight Generation

Automatically extracts:

- Business risks
- Strategic opportunities
- Action items
- Recommendations
- Key discussion themes

### Intelligent Decision Support

Provides structured outputs that help executives and teams make informed decisions faster.

### Secure Authentication

- JWT Authentication
- OAuth Integration

### Modern SaaS Interface

- Responsive UI
- Interactive dashboards
- User-friendly workflow

### Scalable Architecture

Dockerized deployment for production-ready scalability.

---

## Tech Stack

### Frontend

- React
- TypeScript
- Tailwind CSS

### Backend

- FastAPI
- Python

### Database

- PostgreSQL

### Authentication

- JWT
- OAuth

### AI Layer

- Ollama
- Large Language Models (LLMs)

### DevOps

- Docker

---

## System Architecture

Frontend (React + TypeScript)
↓
FastAPI Backend
↓
Authentication Layer (JWT/OAuth)
↓
PostgreSQL Database
↓
Ollama LLM Engine
↓
Decision Intelligence Output

---

## Real-World Impact

DecisionLens AI helps businesses:

- Reduce manual document review effort
- Improve decision-making speed
- Surface hidden risks earlier
- Capture valuable business insights
- Improve strategic planning

Example use cases:

- Executive meetings
- Business strategy sessions
- Customer feedback analysis
- Risk assessment reviews
- Project governance reporting

---

## Project Structure

```text
DECISIONLENS_AI
│
├── backend
│   ├── api
│   ├── services
│   ├── models
│   └── database
│
├── frontend
│   ├── src
│   ├── pages
│   ├── components
│   └── services
│
├── tests
├── uploads
├── memory
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/Ajanikehinde/DECISIONLENS_AI.git
```

```bash
cd DECISIONLENS_AI
```

### Backend Setup

```bash
python -m venv .venv
```

```bash
.venv\Scripts\activate
```

```bash
pip install -r requirements.txt
```

```bash
uvicorn app.main:app --reload
```

### Frontend Setup

```bash
cd frontend
```

```bash
npm install
```

```bash
npm run dev
```

---

## Docker Deployment

```bash
docker compose up --build
```

---

## Testing

```bash
pytest
```

---

## Skills Demonstrated

- Full-Stack Development
- Artificial Intelligence
- Large Language Models (LLMs)
- SaaS Development
- FastAPI
- React
- PostgreSQL
- Authentication & Security
- Docker
- REST API Development
- System Design
- Software Engineering

---

## Future Enhancements

- Multi-user collaboration
- Advanced analytics dashboard
- Cloud deployment on AWS
- Enterprise role-based access control
- AI-generated strategic recommendations
- Decision history tracking

---

## Author

### Kehinde Azeez Ajani

Data Scientist | AI Engineer | Machine Learning Engineer | Data Analyst

GitHub:
https://github.com/Ajanikehinde

---

## Project Highlight

Built an AI-powered SaaS platform that converts unstructured business conversations into actionable decision intelligence using Ollama-powered LLMs, FastAPI, React, PostgreSQL, JWT/OAuth authentication, and Docker.
