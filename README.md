# Silent API

Backend REST & realtime API for **Silent**, an e-commerce platform built with **NestJS**, **TypeScript**, and **MongoDB**.

> **Status:** Early development (active WIP). The roadmap below tracks what is complete and what is currently being built.

## Planned Architecture

- **Framework:** NestJS (Node.js / Express adapter), TypeScript
- **Database:** MongoDB with Mongoose (indexed catalog/order queries, aggregations)
- **Validation & Config:** `class-validator`, `class-transformer`, `@nestjs/config` + Joi
- **Auth & Security:** JWT access/refresh rotation, `argon2`/`bcrypt`, RBAC guards, Helmet, CORS, `@nestjs/throttler`
- **Caching & Async Jobs:** Redis (`ioredis`), BullMQ, Nodemailer (SMTP), `@nestjs/schedule`
- **Media & Realtime:** Multer image upload validation, Socket.IO gateways/rooms

## Roadmap

### Core Setup & Boundaries
- [x] NestJS project scaffold (`silent-api`) & `.env.example`
- [ ] Global `/api` prefix & fail-fast env validation (`@nestjs/config` + Joi)
- [ ] Global `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`, `transform`)
- [ ] Consistent request pipeline (correlation ID middleware, timing interceptor, global HTTP exception filter)

### Auth & Access Control
- [ ] User registration & login (`argon2` / `bcrypt` password hashing)
- [ ] JWT access tokens & rotating refresh tokens
- [ ] `@CurrentUser()`, `@Roles()` decorator & `RolesGuard` (`customer` / `admin`)
- [ ] Service-level ownership checks on user-owned resources (carts, orders, addresses)

### E-Commerce Data & Features (MongoDB + Mongoose)
- [ ] Users schema & unique email index
- [ ] Products & categories CRUD with compound indexes for filtering/sorting
- [ ] Shopping cart & order placement flow
- [ ] Aggregation pipelines (e.g., top-selling products / order summaries)

### Performance, Async Jobs & Security
- [ ] Redis cache-aside for product catalog reads + invalidation on updates
- [ ] BullMQ email queue + Nodemailer worker (welcome & order confirmation emails with retry/backoff)
- [ ] Scheduled cleanup cron jobs (`@nestjs/schedule`)
- [ ] Security hardening (`helmet`, CORS allowlist, login rate limiting via `@nestjs/throttler`)

### Media & Realtime
- [ ] Product image uploads (`FileInterceptor` + `ParseFilePipe` size/type validation)
- [ ] Socket.IO gateway with rooms for live stock & order status updates

## Local Setup

```bash
npm install
cp .env.example .env   # fill in your local values
npm run start:dev
```