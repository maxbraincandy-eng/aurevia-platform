# AUREVIA

**A premium digital art marketplace and luxury online gallery.**

AUREVIA is a luxury digital art house where collectors discover, acquire, and exhibit exceptional original paintings and digital artworks. Designed in the tradition of the world's great auction houses — minimal, elegant, museum-like.

---

## Architecture

Monorepo with two independently deployable services:

```
aurevia-platform/
├── frontend/   # Next.js 14 · TypeScript · Tailwind CSS · React
└── backend/    # Node.js · Express · MongoDB (Mongoose)
```

| Service  | Stack                                  | Default Port |
|----------|----------------------------------------|--------------|
| frontend | Next.js (App Router), TypeScript, Tailwind CSS | 3000 |
| backend  | Node.js, Express, Mongoose             | 5000         |

## Getting Started

### Prerequisites

- Node.js ≥ 18.18
- npm ≥ 9
- A MongoDB instance (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### 1. Clone & install

```bash
git clone https://github.com/maxbraincandy-eng/aurevia-platform.git
cd aurevia-platform

# Backend
cd backend
npm install
cp .env.example .env   # then fill in your MongoDB URI

# Frontend
cd ../frontend
npm install
cp .env.example .env.local
```

### 2. Run locally

In two terminals:

```bash
# Terminal 1 — API (http://localhost:5000)
cd backend
npm run dev

# Terminal 2 — Web (http://localhost:3000)
cd frontend
npm run dev
```

Verify the API is alive: `GET http://localhost:5000/api/v1/health`

## Deployment (Railway)

Each service is deployed as its own Railway service from this single repository:

1. Create a Railway project and add **two services**, both pointing at this repo.
2. Set the **Root Directory** of one service to `frontend/` and the other to `backend/`.
3. Add a **MongoDB** plugin (or use Atlas) and set the environment variables below.
4. Railway auto-detects the `railway.json` in each service directory.

### Environment variables

**backend**

| Variable      | Description                          |
|---------------|--------------------------------------|
| `PORT`        | Provided by Railway automatically    |
| `MONGODB_URI` | MongoDB connection string            |
| `NODE_ENV`    | `production`                         |
| `CLIENT_URL`  | Public URL of the frontend (CORS)    |

**frontend**

| Variable              | Description                     |
|-----------------------|---------------------------------|
| `NEXT_PUBLIC_API_URL` | Public URL of the backend API   |

## Roadmap

- Discover artworks · curated browsing
- Buy original paintings & digital art
- Sell artworks · artist onboarding
- Artist profiles & collections
- Live auctions
- Online exhibitions

## Project Conventions

- **Clean architecture** — routes → controllers → services → models on the backend; feature-oriented components on the frontend.
- **Reusable components** — shared UI primitives live in `frontend/src/components/ui`.
- **API versioning** — all endpoints are served under `/api/v1`.
- **Environment isolation** — no secrets in the repo; `.env.example` documents every variable.
