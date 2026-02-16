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

## Contributors / Project Submission

Project Submitted By

Name: Sushank Dahiwadkar

College Name: BITS Pilani

Branch: Data Science

Email: sushank@gmail.com

Expected Degree Completion Year: 2026

Name: Swapneel Petkar

College Name: BITS Pilani

Branch: Data Science

Email: swapneel@gmail.com

Expected Degree Completion Year: 2026

Project Code: 45DP777

Project Name (original submission): MERN Stack To-Do App

Abstract (provided):

> The MERN Stack To-Do App is a full-stack web application that allows users to create, update, and delete tasks. It provides a simple and intuitive interface for task management with user authentication, data persistence, and responsive UI. The project follows the CRUD (Create, Read, Update, Delete) operations and uses MongoDB as the database, Express.js as the backend framework, React for the frontend, and Node.js for server-side scripting.

Domain: Web Development, Productivity

Technologies Used: MongoDB, Express.js, React.js, Node.js

Tools Used: VS Code, Postman, MongoDB Compass, Git & GitHub

Project Link: GitHub Repository

Instructions to run the project (as provided)

```bash
git clone <this-repo-url>
cd <repo-root>

# Backend
cd backend
npm install
create a .env with MONGO_URI, PORT, JWT_SECRET
npm run dev

# Frontend
cd ../frontend
npm install
npm run dev
```

Output Images / Screenshots / Files

- (Add screenshots or exported assets here — place them in `frontend/public/` and link them below.)

---

If you want, I can add example screenshots, update the submission metadata to say "Beatbox" instead of the To-Do app, or create a quick `postman` collection for the API. What would you like next?
