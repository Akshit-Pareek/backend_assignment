# Task Management API Backend

A scalable, secure, and robust RESTful API built with Node.js, Express, MySQL, and Redis. This project serves as the backend for a Task Management application, featuring Role-Based Access Control (RBAC), JSON Web Token (JWT) authentication, rate limiting, and caching mechanisms.

## Table of Contents
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Prerequisites](#prerequisites)
- [Getting Started (Docker)](#getting-started-docker-recommended)
- [Getting Started (Local Native)](#getting-started-local-native)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)
- [Architecture & Scalability](#architecture--scalability)

## Features
- **User Authentication**: Secure registration and login using JWTs and bcrypt for password hashing.
- **Role-Based Access Control (RBAC)**: Distinct permissions for `ADMIN` and standard `USER` accounts.
- **CRUD Operations**: Complete Create, Read, Update, and Delete capabilities for tasks.
- **Caching**: Redis integration for extreme performance in fetching tasks to reduce database load.
- **Advanced Logging**: Winston & Morgan for structured HTTP request and runtime error logging.
- **Input Validation & Security**: Hardened with CORS middleware and proper parameter validations.
- **Dockerized Environment**: Effortless local setup using Docker and Docker Compose.

## Technologies Used
- **Backend Framework**: Node.js & Express.js
- **Database**: MySQL 8.0
- **Cache**: Redis
- **Authentication**: JSON Web Tokens (JWT) & bcrypt
- **Logging**: Morgan & Winston
- **Containerization**: Docker & Docker Compose

## Prerequisites
- **Git**
- **Docker & Docker Compose** (Recommended for easiest setup)
- **Node.js (v18+)** & **MySQL** & **Redis** (If installing locally without Docker)

## Getting Started: Docker (Recommended)

The easiest way to get the database, caching, and the application running is via Docker.

1. **Clone the repository:**
   ```bash
   git clone <repository_url>
   cd backend
   ```

2. **Run Docker Compose:**
   ```bash
   docker-compose up --build -d
   ```
   This will spin up three containers:
   - `assignment_mysql` (Database)
   - `assignment_redis` (Cache)
   - `assignment_backend` (Node API running on Port 5000)

   The database schema is automatically initialized on the first run.

3. **Check Logs (Optional):**
   ```bash
   docker-compose logs -f backend
   ```

## Getting Started: Local Native

If you prefer running without Docker:

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment:**
   Update the `.env` file with your local MySQL and Redis credentials.

3. **Initialize Database:**
   Import `database/schema.sql` into your local MySQL instance.

4. **Start Application:**
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login and receive JWT

### Tasks
*Note: All task endpoints require a valid JWT via the `Authorization: Bearer <token>` header.*
- `POST /api/v1/tasks` - Create a new task
- `GET /api/v1/tasks` - Fetch all tasks (Cached, admins see all, users see their own)
- `GET /api/v1/tasks/:id` - Fetch a single task by ID
- `PUT /api/v1/tasks/:id` - Update a task
- `DELETE /api/v1/tasks/:id` - Delete a task

## Environment Variables

Create a `.env` in the root folder. Available options:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=backend_intern_db
JWT_SECRET=your_super_secret_key
REDIS_URL=redis://localhost:6379
```

## Architecture & Scalability
See the [SCALABILITY.md](./SCALABILITY.md) file for deep insights into system design, microservices, load balancing, and performance optimization choices for this API.
