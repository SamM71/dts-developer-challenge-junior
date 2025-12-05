# dts-developer-challenge-junior

A full-stack Task Manager application with a Node.js/Express backend and a vanilla JavaScript frontend.

## Project Structure

```
├── backend/          # Node.js Express API server
│   ├── api.js        # Main Express app setup
│   ├── index.js      # Server entry point
│   ├── controllers/  # Request handlers
│   ├── models/       # Database models
│   ├── routers/      # API route definitions
│   └── database/     # Database connection and setup
├── frontend/         # HTML/CSS/JS web application
│   ├── index.html    # Main page
│   ├── js/
│   │   └── tasks.js  # Form handler and API client
│   └── package.json
└── README.md
```

## Features

- **Create Tasks** – Add tasks with name, description, status, and due date
- **Form Validation** – Client-side validation for all required fields
- **Database** – PostgreSQL with persistent task storage

## Setup

### Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

### Add environment variable
Add `PASSWORD` to .env file in backend directory.

## Running the Application

#### Backend
```bash
cd backend
npm start
```

#### Frontend
```bash
cd frontend
npm start
```

## Available Scripts

### Backend (`backend/package.json`)
- `npm start` – Run the server in production mode
- `npm run dev` – Run with nodemon for development (auto-reload on changes)
- `npm test` – Run unit tests with Jest
- `npm run setup-db` – Initialize or reset the database

### Frontend (`frontend/package.json`)
- `npm start` – Start the live-reload development server
- `npm run dev` – Same as `npm start`
- `npm test` – Placeholder for test configuration

## API Endpoints

### POST `/tasks`
Create a new task.

**Request Body:**
```json
{
  "task_name": "Task Title",
  "task_description": "Optional description",
  "task_status": "not started",
  "date_due": "2025-12-31"
}
```

**Status Values:**
- `not started`
- `in progress`
- `completed`

**Response:**
```json
{
  "task": {
    "id": 1,
    "name": "Task Title",
    "task_description": "Optional description",
    "status": "not started",
    "date_due": "2025-12-31"
  }
}
```

## Form Validation

The frontend enforces:
- **Task Name:** Required, max 30 characters
- **Description:** Optional, max 500 characters
- **Status:** Required, must be one of the predefined values
- **Due Date:** Required, must not be in the past

## Development

- Backend uses **Express.js** for routing and **node-postgres (pg)** for database connections
- Frontend uses vanilla HTML, CSS, and JavaScript with the **Fetch API**
- Use `npm run dev` in the backend directory for automatic server restarts during development
