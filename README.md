# DecisionLens AI

## Overview

DecisionLens AI is an AI-powered decision intelligence platform designed to help individuals and organizations make better decisions through structured analysis, data-driven insights, and artificial intelligence. The platform enables users to evaluate alternatives, compare trade-offs, track decision outcomes, and gain AI-generated recommendations to support informed decision-making.

This project demonstrates full-stack software development, API integration, authentication, database management, and AI-assisted analytics using modern web technologies.

---

## Key Features

* Secure user registration and authentication
* AI-powered decision analysis and recommendations
* Interactive dashboard for decision tracking
* Analytics and reporting capabilities
* Decision history management
* Source and evidence tracking
* Responsive user interface
* RESTful API architecture
* MongoDB data persistence
* Automated backend testing

---

## Business Problem

Decision-making often involves evaluating multiple alternatives, risks, and outcomes. Many individuals and businesses struggle to organize information effectively, resulting in delayed or suboptimal decisions.

DecisionLens AI addresses this challenge by providing a centralized platform that combines structured decision frameworks with AI-generated insights, enabling users to make more confident, transparent, and data-informed decisions.

---

## System Architecture

```text
React Frontend
      │
      ▼
 FastAPI Backend
      │
      ▼
 MongoDB Database
      │
      ▼
 AI Analysis Engine
```

---

## Technology Stack

### Frontend

* React.js
* React Router
* Axios
* Tailwind CSS
* JavaScript

### Backend

* Python
* FastAPI
* Uvicorn
* Pydantic

### Database

* MongoDB

### Testing

* Pytest

### Version Control

* Git
* GitHub

---

## Project Structure

```text
DecisionLens-AI/
│
├── backend/
│   ├── server.py
│   ├── requirements.txt
│   └── tests/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── .env
│
├── memory/
├── uploads/
├── test_reports/
├── tests/
└── README.md
```

---

## Installation and Setup

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/DecisionLens-AI.git
cd DecisionLens-AI
```

---

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn server:app --reload
```

Backend will be available at:

```text
http://127.0.0.1:8000
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend will be available at:

```text
http://localhost:3000
```

---

## Environment Variables

### Frontend (.env)

```env
REACT_APP_BACKEND_URL=http://127.0.0.1:8000
```

### Backend (.env)

```env
MONGO_URL=your_mongodb_connection_string
DB_NAME=decisionlens
```

---

## Running Tests

Execute backend tests:

```bash
pytest
```

Run specific test files:

```bash
pytest backend/tests/
```

---

## API Features

The backend provides RESTful APIs for:

* User registration
* User authentication
* Session management
* Decision creation
* Decision retrieval
* Decision updates
* Analytics generation
* AI-powered recommendations

---

## Challenges Solved

During development, several technical challenges were addressed:

* Frontend-to-backend communication using REST APIs
* Environment variable management
* Authentication workflows
* MongoDB integration and data persistence
* API error handling
* Automated testing implementation
* React state management
* Secure user session handling

---

## Lessons Learned

This project provided hands-on experience with:

* Building scalable full-stack applications
* Designing RESTful APIs
* Managing frontend and backend integration
* Database schema design
* Authentication and authorization
* Software testing practices
* Git version control workflows
* Debugging production-style issues

---

## Future Enhancements

Planned improvements include:

* Advanced AI recommendation engine
* Decision outcome prediction models
* Multi-user collaboration
* Team workspaces
* Role-based access control
* Cloud deployment
* Real-time notifications
* Exportable decision reports
* Enhanced analytics dashboards

---

## Portfolio Highlights

This project demonstrates practical skills in:

* Full-Stack Development
* Data Analytics
* Software Engineering
* API Development
* Database Management
* Artificial Intelligence Integration
* Test-Driven Development
* Git and GitHub Workflows

---

## Author

### Kehinde Azeez Ajani

Data Analyst | Data Scientist | Data Engineer | AI Enthusiast

GitHub: https://github.com/Ajanikehinde

LinkedIn: https://www.linkedin.com/in/kehinde-azeez-ajani-88676416a

---

## License

This project is provided for educational, research, and portfolio purposes.

Feel free to fork, explore, and contribute.
