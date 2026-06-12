# Task Manager

A full-stack Task Management application built using React, Node.js, Express.js, and MongoDB Atlas.

## Features

* User Registration
* User Login
* JWT Authentication
* Role-Based Access Control (Admin/User)
* Task CRUD Operations
* Protected Routes
* MongoDB Atlas Integration
* React Frontend Dashboard

## Tech Stack

### Frontend

* React.js
* Axios
* React Router DOM

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas

### Authentication

* JWT
* Bcrypt

## Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Create `.env` inside backend:

```env
PORT=5000

JWT_SECRET=your_secret_key

MONGO_URI=your_mongodb_connection_string
```

## API Endpoints

### Authentication

POST /api/auth/register

POST /api/auth/login

### User

GET /api/user/profile

### Tasks

POST /api/tasks

GET /api/tasks

PUT /api/tasks/:id

DELETE /api/tasks/:id

```
```
