# Scalability & Architecture Note

This document outlines the strategic decisions made to ensure the Task Management API remains performant, resilient, and highly scalable under load.

---

## 1. Caching Strategy (Redis)

### Read-Heavy Workloads
To drastically reduce database I/O, we implemented an in-memory Redis caching layer:
- **Operation Targeted:** `GET /api/v1/tasks` is computationally expensive as it requires complex queries involving Role-Based Access Control and user authentication.
- **Cache-Aside Pattern:** On fetch, the application first checks Redis. If the data is absent (`cache miss`), it queries MySQL, stores the result in Redis with a TTL (Time-to-Live), and returns the payload.
- **Cache Invalidation:** To prevent stale data, write operations (`POST`, `PUT`, `DELETE` tasks) automatically invalidate the associated Redis `cacheKey`.

### Future Iterations
- Implement **Redis Pub/Sub** to invalidate caches seamlessly across multiple API Node instances instead of relying on local eviction policies.

---

## 2. Microservices Architecture Roadmap

While the application is currently a monolithic service suited for early-stage MVC applications, its strict domain boundaries allow an easy transition to microservices:

1. **Authentication Service**: Isolating user registration, JWT generation, and RBAC into an independent OAuth2/OIDC compatible microservice.
2. **Task Management Service**: Handling exclusively CRUD core rules.
3. **Notification Service** (Future): Emitting real-time updates via WebSockets when task status changes occur.

By separating these domains, we can scale memory/CPU strictly where it’s needed (e.g., the Task Service might require more aggressive horizontal auto-scaling than Auth).

---

## 3. Load Balancing & Clustering

### Node.js Event Loop Tuning
Since Node.js operates on a single thread, deploying a single instance leaves robust multi-core server resources underutilized. 
- **Current Setup**: Leveraging Docker allows for explicit container replication via an orchestrator like Kubernetes or Docker Swarm.
- **Reverse Proxy**: Using NGINX or AWS Application Load Balancer (ALB) to distribute incoming HTTP requests using a Round Robin or Least Connections algorithm across identical isolated API containers.

---

## 4. Database Optimization

To support millions of rows traversing the `tasks` and `users` tables:
- **Connection Pooling**: Implemented via `mysql2/promise` to maintain a pool of reusable connections (max 10 active connections right now) rather than opening/closing sockets per request.
- **Indexing**: 
  - Ensure B-Tree Indexes are placed on `user_id` in the `tasks` table, as sorting and filtering operations aggressively rely on this relation.
  - Adding indexes on the `status` column for fast analytics query aggregation.
- **Vertical vs. Horizontal Scaling**: Read replicas (Master-Slave architecture) should be introduced. Write operations go to the primary master, while `GET` requests read from heavily mirrored replica nodes.

---

## 5. Structured Observability (Logging)

Silent failures are critical flaws in scaled architectures.
- Implemented **Morgan** for HTTP tracing.
- Implemented **Winston** for robust file-based error and status logging.
- Next step: Forwarding `combined.log` and `error.log` to a centralized ELK stack (Elasticsearch, Logstash, Kibana) or Datadog for actionable metrics and real-time alerts.
