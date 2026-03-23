# Simple B2B CRM

A modern, mobile-responsive Business-to-Business (B2B) CRM built to manage relationships with key decision-makers seamlessly. 

## 🚀 Features

- **Company Management:** Create, view, update, and delete company profiles.
- **Contact Map:** Track key personnel, their titles, buying roles (Decision Maker, Influencer, Initiator, User), and relationship strength indicators.
- **Interaction Log:** Keep a chronological timeline of all meetings, calls, and e-mails associated with individual contacts.
- **Instant Search:** Lightning-fast company searching and filtering.
- **Responsive Architecture:** Clean, tech-oriented UI built for smooth operation on Mobile platforms via "Sticky Action Bars" and enlarged actionable areas.

## 🛠 Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS v4 (PostCSS), React Router DOM, Lucide React icons, Vitest & React Testing Library (for UI tests).
- **Backend:** Node.js, Express, Prisma ORM, Jest & Supertest (for backend API automation testing).
- **Database:** PostgreSQL.
- **Infrastructure:** Docker & Docker Compose (Monorepo architecture).

## 📁 Project Structure

```text
simple-b2b-crm/
├── docker-compose.yml       # Docker orchestration for DB, API, and UI
├── backend/                 # Node.js Express API
│   ├── prisma/              # Database schema definition (schema.prisma) & seed
│   ├── src/
│   │   ├── controllers/     # Execution logic for Company, Contact, Task
│   │   ├── routes/          # Express REST Routers setup
│   │   └── index.js         # Backend Entry point
│   ├── tests/               # API Automated Tests (Jest)
│   └── Dockerfile
└── frontend/                # React (Vite) User Interface
    ├── src/
    │   ├── api/             # Axios API client pointing to Backend
    │   ├── pages/           # Screen views (Companies grid, CompanyDetail 360)
    │   ├── App.jsx          # React Global router setup
    │   └── index.css        # Tailwind configurations
    └── Dockerfile
```

## ⚙️ How to Run Locally

### Prerequisites
- [Docker](https://www.docker.com/) and Docker Compose installed.

### Start the Application

To initialize and run all required services simultaneously (PostgreSQL Database, Node.js Backend, React Frontend), simply type:

```bash
docker compose up -d --build
```
> *Note: Upon booting, the backend container automatically synchronizes schemas (`prisma db push`) and prepares the PostgreSQL instances.*

### Access the Apps

- **Frontend UI Space:** [http://localhost:5173](http://localhost:5173)
- **Backend API Health Check:** [http://localhost:3000/api/health](http://localhost:3000/api/health)

## 🌱 Database Seeding

To quickly populate the fresh CRM with placeholder data (dummy companies, demo contacts), execute the seed script natively inside the backend container:

```bash
docker compose exec backend node prisma/seed.js
```

## 🧪 Testing Matrices

The CRM includes continuous automated E2E and Unit testing structures.

**Run Backend API Tests (Jest & Supertest, checks DB logic & SQL Injection blocks):**
```bash
docker compose exec backend npm run test
```

**Run Frontend UI Tests (Vitest & React Testing Library, checks Modal states and DOM):**
```bash
# Run locally within the frontend service directory
cd frontend
npm run test
```

## 🚀 CI/CD & Deployment

This project uses **GitHub Actions** for Automated Testing and a fully Serverless auto-deployment pipeline.

1. **Frontend (Vercel):** Connected via GitHub. Reads configuration from `frontend/vercel.json` for React Router navigation.
2. **Backend (Render):** Deployed natively via `render.yaml` Blueprint Automation. Connects to a cloud-managed PostgreSQL database.
3. **Automated CI Tests:** `.github/workflows/ci.yml` strictly enforces ESLint pass and checks Vitest (Frontend) / Jest (Backend) integrity on every Pull Request.
