
# Smart Appointment & Reminder Manager

## Overview
A web application (React + Vite frontend, Node.js + Express backend, PostgreSQL) to manage appointments, automated reminders, and analytics for small businesses. It demonstrates needs analysis, system design, implementation, testing guidance, and dockerized deployment.

## Quick start (using Docker Compose)
1. Copy `.env.example` to `.env` in the backend folder and edit if needed.
2. Start services:
   ```bash
   docker compose up --build
   ```
3. Backend API: http://localhost:4000/api
   Frontend: http://localhost:3000

Notes: Backend will attempt to `sequelize.sync()` on startup to create tables automatically for demo purposes.

# Smart-Appointment
