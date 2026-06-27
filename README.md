# SentinelAuth 🛡️

[![Docker Web App](https://img.shields.io/badge/docker-containerized-blue.svg?logo=docker&logoColor=white)](https://www.docker.com/)
[![CI/CD Pipeline](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-orange.svg?logo=github-actions&logoColor=white)](https://github.com/features/actions)
[![React](https://img.shields.io/badge/React-18.3-61DAFB.svg?style=flat&logo=react)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-20.x-339933.svg?style=flat&logo=node.js)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express-4.19-000000.svg?style=flat&logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248.svg?style=flat&logo=mongodb)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**SentinelAuth** is a production-ready, containerized full-stack authentication system designed with a modern glassmorphic interface and robust role-based security. Built with a React (Vite) frontend and a Node.js (Express) backend connecting to a MongoDB database, the entire application stack is containerized with Docker and ready for modern Cloud-native deployment via automated CI/CD pipelines.

---

## 🌟 Key Features

*   **Secure Session Authentication:** Implements secure JWT token verification and session management.
*   **Role-Based Access Control (RBAC):** Restricts interface capabilities and API access depending on the logged-in role (`Standard User` vs. `Administrator`).
*   **Administrative User Database:** Exclusive console for administrators to view and monitor all registered accounts safely retrieved from MongoDB.
*   **Real-time Health Checking:** Automated background pinging to detect and display live backend server connectivity status instantly.
*   **Premium Glassmorphic Design:** Sleek UI built with custom CSS variables, responsive grids, soft gradients, dynamic glowing background orbs, and micro-interactions.
*   **Orchestrated Containerization:** Full Docker support with multi-stage builds and Docker Compose integration for seamless local development and deployment.
*   **Continuous Integration & Deployment (CI/CD):** Ready-to-go workflows for linting, testing, and building Docker images automatically.

---

## 🏗️ Architecture & Technology Stack

The application uses a decoupled client-server architecture:

```mermaid
flowchart TD
    subgraph Client [Client-Side App]
        Vite[Vite React App] --> UI[Glassmorphic UI]
        Vite --> AuthContext[Auth State / LocalStorage]
        Vite --> Ping[Server Status Ping]
    end

    subgraph Server [Backend REST API]
        Express[Express.js Server] --> Routes[User Routes]
        Routes --> Middlewares[Auth & RBAC Middleware]
        Middlewares --> Controllers[User Controllers]
    end

    subgraph Database [Storage Layer]
        MongoDB[(MongoDB Database)]
    end

    Vite -- HTTP / JSON Requests --> Express
    Controllers -- Mongoose ODM --> MongoDB
```

*   **Frontend:** React 18 (Vite build system), modern CSS variables, responsive design.
*   **Backend:** Node.js, Express REST API, CORS enabled, secure environment variables.
*   **Database:** MongoDB via Mongoose ODM for structured, schema-validated user storage.
*   **DevOps:** Docker containers, Docker Compose multi-service orchestration, GitHub Actions CI/CD workflows.

---

## 📂 Directory Structure

```text
├── client/                 # React Frontend application
│   ├── public/             # Static public assets
│   ├── src/                # React components and styling
│   │   ├── App.jsx         # Main application logic & dashboard view
│   │   └── index.css       # Design system & CSS animations
│   ├── Dockerfile          # Frontend container definition
│   └── package.json        # Frontend dependencies
├── server/                 # Express Backend API
│   ├── config/             # DB and configuration modules
│   ├── controllers/        # Route handler functions
│   ├── middlewares/        # Authentication & Role verification
│   ├── models/             # Mongoose database models
│   ├── routes/             # Express API endpoint routes
│   ├── Dockerfile          # Backend container definition
│   └── server.js           # Server entry point
├── docker-compose.yml      # Orchestration for client, server & MongoDB
└── README.md               # Documentation
```

---

## 🚀 Getting Started

### 📋 Prerequisites
Make sure you have the following installed on your system:
*   [Node.js](https://nodejs.org/) (v20+ recommended)
*   [MongoDB](https://www.mongodb.com/) (running locally or remote connection string)
*   [Docker](https://www.docker.com/products/docker-desktop/) (optional, for containerized execution)

---

### Method 1: Traditional Local Development (Manual Setup)

#### 1. Configure and Run the Backend Server
Navigate to the server directory and set up environment variables:
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/authentication
```

Start the backend in development mode (with nodemon):
```bash
npm run dev
```
The server will start running on `http://localhost:5000`.

#### 2. Configure and Run the Client Application
Open a new terminal window, navigate to the client directory, and install dependencies:
```bash
cd client
npm install
```

Start the Vite development server:
```bash
npm run dev
```
The client dashboard will be available at `http://localhost:5173`.

---

### Method 2: Containerized Execution (Docker & Docker Compose)

The repository provides fully-configured Docker containers to spin up the entire multi-container environment (Frontend, Backend, and MongoDB Database) with a single command.

#### Run with Docker Compose
From the root directory, simply run:
```bash
docker-compose up --build
```

This command will:
1.  Pull the official lightweight MongoDB image.
2.  Build the backend container using the customized `Dockerfile` inside `/server`.
3.  Build the frontend container using the `Dockerfile` inside `/client` (serving the built assets).
4.  Expose the frontend on `http://localhost:5173` and backend on `http://localhost:5000` with network links pre-configured.

To stop the containers:
```bash
docker-compose down
```

---

## 🛡️ API Endpoint Reference

| Endpoint | HTTP Method | Access | Description | Request Body |
| :--- | :--- | :--- | :--- | :--- |
| `/api/health` | GET | Public | Server status and connectivity check | None |
| `/api/users/register` | POST | Public | Register a new user | `{ name, email, password }` |
| `/api/users/login` | POST | Public | Authenticate user & get auth token | `{ email, password }` |
| `/api/users/profile` | GET | Protected | Get detailed profile of current user | None (Requires Bearer token) |
| `/api/users` | GET | Admin Only | Get list of all registered users | None (Requires Admin Bearer token) |

---

## ⚙️ CI/CD Pipeline (GitHub Actions)

This project features a fully automated workflow located in `.github/workflows/ci-cd.yml` which triggers on every pull request and push to the `main` branch. 

### Pipeline Workflow Stages
1.  **Code Validation & Linting:** Runs ESLint checks on the React frontend and checks backend files for standard clean code conventions.
2.  **Container Building & Verification:** Builds separate Docker images for `/client` and `/server` to verify that there are no compilation errors or broken build dependency paths.
3.  **Secure Registry Push:** Once validation passes on the main branch, production-grade Docker images are built and pushed directly to the Docker Hub registry or GitHub Container Registry (GHCR), tagged with the release version.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
