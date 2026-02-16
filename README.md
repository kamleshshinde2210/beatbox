# Beatbox: Kind of Music Streaming Platform

## Project Summary

Beatbox is a lightweight music streaming prototype built with a MERN-style architecture: a Node/Express backend with MongoDB models and a React frontend (Vite). It provides a simple UI for browsing songs, artist cards, playback controls, and user authentication endpoints.

## Key Features

- Browse and view song details
- Play music via the `Player` component
- User authentication and user profiles (backend routes and `auth` routes)
- CRUD for song data via backend routes
- Responsive frontend components built with React + Vite

## Repository Structure

- `backend/` — Express server, Mongoose models and API routes
  - `server.js` — backend entrypoint
  - `models/` — `Song.js`, `User.js`
  - `routes/` — `auth.routes.js`, `song.routes.js`, `userRoutes.js`
- `frontend/` — React + Vite application
  - `src/` — React source files and components (`Player.jsx`, `SongCard.jsx`, `SongDetail.jsx`, `Navbar.jsx`, etc.)

## Tech Stack

- Backend: Node.js, Express, Mongoose (MongoDB)
- Frontend: React, Vite
- Auth: JSON Web Tokens (`jsonwebtoken`)
- Dev tools: `nodemon`, ESLint

## Prerequisites

- Node.js (v18+ recommended)
- npm
- MongoDB instance (Atlas or local)

## Environment Variables

Create a `.env` file inside `backend/` with at least:

- `MONGO_URI` — MongoDB connection string
- `PORT` — (optional) backend port, default used by `server.js` if not set
- `JWT_SECRET` — secret used for signing JWTs

## Install & Run (development)

1. Install backend dependencies and start the server:

```bash
cd backend
npm install
# dev server with nodemon
npm run dev
```

2. Install frontend dependencies and start the dev server:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend in your browser at the address shown by Vite (usually `http://localhost:5173`), and the backend will run on the `PORT` you configured (commonly `5000`).

## Notable Files

- `backend/server.js` — Express app and API endpoints
- `backend/models/Song.js` — Song schema
- `backend/models/User.js` — User schema
- `frontend/src/App.jsx` — main React app
- `frontend/src/components/Player.jsx` — audio player UI

## Contributor

- Name: Kamlesh Shinde

- College Name: Dr DY Patil College, Talegaon

- Branch: Computer Engineering

- Email: kamleshshinde2210@gmail.com

- Expected Degree Completion Year: 2027

---

All other project information is listed above. If you'd like I can add screenshots, update any project metadata, or generate an API Postman collection next.
