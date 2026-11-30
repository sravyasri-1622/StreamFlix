# StreamFlix Professional

A Netflix-inspired full-stack educational streaming catalogue project.

## Stack
React + Vite, Express, MongoDB/Mongoose, JWT, bcrypt, Recharts-ready admin stats.

## Setup
1. Install Node.js 18 or later.
2. Create a MongoDB Atlas cluster and copy its connection string.
3. In `backend`, copy `.env.example` to `.env`; fill in `MONGODB_URI` and a long random `JWT_SECRET`. Set a strong `ADMIN_PASSWORD`.
4. Run `npm install` in `backend`, then `npm run seed`, then `npm run dev`.
5. In another terminal, enter `frontend`, run `npm install`, then `npm run dev`.
6. Open the Vite URL (usually http://localhost:5173).

## Demo admin
Use the `ADMIN_EMAIL` and `ADMIN_PASSWORD` values from your backend `.env` after running the seed command. Change the password before any public deployment.

## Notes
The sample video URL is a short public demo clip, not a commercial film. Only add video content that you own or are licensed to stream. This is a learning project starter; before public production use, add robust schema validation, CSRF protection for cookie-authenticated state-changing requests, audit logging, account recovery, email verification, tests, and secure secret management.