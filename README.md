# Nexus Spirit (SIN)

Sovereign Intelligence Network MVP.

## Features

- User Registration
- User Login
- JWT Authentication
- Agent Creation
- Personal Agent Dashboard
- PostgreSQL Database
- Prisma ORM

## Tech Stack

- Next.js
- TypeScript
- TailwindCSS
- PostgreSQL
- Prisma

## Setup

Install dependencies:

```bash
npm install
```

Configure environment:

```env
DATABASE_URL=postgresql://user@localhost:5432/nexus_spirit
```

Run migrations:

```bash
npx prisma migrate dev
```

Start development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## MVP Scope

Included:

- Authentication
- Agent Management
- Dashboard

Not Included:

- AI Chat
- OpenRouter
- Payments
- Blockchain
- Crypto Wallets
- Tokens
