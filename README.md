# Orbit Tasks

A creative full-stack task management web app — **mission control** for your work. Built with Next.js, Prisma, JWT auth, and real-time WebSocket sync.

![Stack](https://img.shields.io/badge/Next.js-14-black?style=flat-square)
![Prisma](https://img.shields.io/badge/Prisma-SQLite-2D3748?style=flat-square)
![Socket.io](https://img.shields.io/badge/Socket.io-real--time-010101?style=flat-square)

## Features

- **Authentication** — Register, login, logout with JWT httpOnly cookies and route protection
- **Task CRUD** — Create, read, update, delete tasks with title, description, priority, due date
- **Kanban board** — Drag-free status columns: Orbit (Todo) → Launch (In Progress) → Landed (Done)
- **Real-time sync** — Socket.io broadcasts task changes to your session instantly
- **Responsive UI** — Works on mobile and desktop; kanban + list views, search, stats

## Quick start

```bash
# Install dependencies
npm install

# Create database & generate client
npm run db:push

# Optional: seed demo account
npm run db:seed

# Start dev server (Next.js + WebSockets)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Demo account (after seed)

| Email | Password |
|-------|----------|
| `demo@orbit.dev` | `demo123` |

## Project structure

```
├── server.js              # Custom server (Next.js + Socket.io)
├── prisma/
│   ├── schema.prisma      # User & Task models
│   └── seed.js
├── src/
│   ├── app/
│   │   ├── api/           # REST API (auth + tasks)
│   │   ├── dashboard/     # Protected task board
│   │   ├── login|register/
│   │   └── page.tsx         # Landing page
│   ├── components/        # UI (Kanban, TaskCard, modals)
│   ├── hooks/             # useTasks, useSocket
│   ├── lib/               # Auth, Prisma, validations
│   └── middleware.ts      # Route protection
```

## API reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| POST | `/api/auth/logout` | Sign out |
| GET | `/api/auth/me` | Current user |
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Create task |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

## Environment

Copy `.env.example` to `.env` and set:

```
JWT_SECRET=your-long-random-secret
PORT=3000
```

## Learning outcomes

This project demonstrates:

1. **Full-stack layout** — App router, API routes, custom server, database layer
2. **API integration** — Client hooks calling REST endpoints with validation (Zod)
3. **Dynamic data** — Server-rendered initial state + client updates + WebSocket push
4. **Auth patterns** — Password hashing, JWT sessions, middleware guards

## Tech stack

- **Frontend:** Next.js 14, React 18, Tailwind CSS, Framer Motion
- **Backend:** Next.js API routes, custom Node server
- **Database:** SQLite + Prisma ORM
- **Real-time:** Socket.io
- **Auth:** bcryptjs + jose (JWT)

## License

MIT — built for learning and experimentation.
