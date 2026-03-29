# Backend Developer Intern Assignment

A Scalable REST API with Authentication & Role-Based Access control for managing tasks, accompanied by a React frontend.

## Tech Stack
- **Backend:** Node.js, Express.js, native JavaScript, `mysql2` driver (no ORMs).
- **Frontend:** React (Vite template), Tailwind CSS v4, `fetch` API.
- **Database:** MySQL.
- **Security:** `bcrypt` for password hashing, `jsonwebtoken` (JWT) for authentication.

---

## 🚀 Getting Started

### 1. Database Setup
1. Create a local MySQL database.
2. Run the provided SQL script to construct the tables:
   ```bash
   mysql -u root -p < backend/database/schema.sql
   ```

### 2. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Update the `.env` file credentials to match your local MySQL configuration.
3. Install dependencies and start the server:
   ```bash
   npm install
   npm start
   ```
   *The server runs on http://localhost:5000*

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies and start the development server:
   ```bash
   npm install
   npm run dev
   ```
   *The interface is exposed usually at http://localhost:5173*

---

## 📌 Features
- **User Authentication:** JSON Web Token issuance and protected routes.
- **Role-Based Access Control:** Differentiated actions for `USER` and `ADMIN` (Admins can view all platform tasks).
- **CRUD Entities:** Full Task Management (Create, Read, Update, Delete).
- **Frontend App:** Fully-integrated React application demonstrating login flows and fetching protected resources dynamically.

---

## 📈 Scalability Note
The project architecture is built intentionally detached, allowing independent scaling measures:

1. **Microservices Approach:**
   Currently monolithic, but routing isolates `Auth` from `Tasks`. If computational load increases, `Auth` processes can easily be decoupled entirely into their custom domain services.

2. **Database Read/Write Replicas & Connection Pooling:**
   We strictly handle interactions via `createPool` minimizing connection latency. We can branch MySQL write tasks to a primary node and execute heavy Reads via Replica Sets.

3. **Caching Strategy (Redis Consideration):**
   Heavy repeating loads like "Get All Tasks" could easily implement a proxy layer evaluating Redis first. If an invalidation occurs (like Task Update), the cache drops mapping the current request string.

4. **Stateless JWT Authorization:**
   Because JSON Web Tokens decode independent of session trackers, an upstream Nginx/HAProxy load balancer can freely bounce user traffic across multiple Dockerized Node containers seamlessly without needing sticky sessions.
