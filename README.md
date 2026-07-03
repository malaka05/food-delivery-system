# FoodGo MERN Application

This is a complete MERN stack application built with:
- **MongoDB** (Database)
- **Express.js** (Backend API)
- **React/Next.js** (Frontend)
- **Node.js** (Runtime)

## Structure
- `/frontend`: Next.js frontend application
- `/backend`: Express.js backend API

## Getting Started

1. Set up your `.env` variables in both `/frontend` and `/backend` (see `.env.example` if available).
2. Install dependencies by running the following command from the root folder:
   ```bash
   npm run install:all
   ```
3. Start the application:
   ```bash
   npm run dev
   ```

This will run both the frontend and backend concurrently.

### Backend Seeds
To populate the database with demo data:
```bash
cd backend
node seed.js
```
