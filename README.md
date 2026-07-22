# Zerodha Clone

A full-stack stock brokerage and trading platform clone inspired by Zerodha, built using the MERN stack (MongoDB, Express.js, React.js, Node.js). 

This project simulates a real-world trading platform with a landing page for new users, an authentication system, and a comprehensive dashboard for tracking holdings, positions, and orders.

## Features

- **Landing Page (Frontend)**: A modern, responsive marketing and information site with Signup and Login flows.
- **Trading Dashboard**: A dedicated, secure React application that displays user portfolios, including:
  - Watchlist & Market Indices
  - Current Holdings & Positions
  - Order Management
  - Funds Summary
- **Authentication**: Secure JWT-based authentication flow with HTTP-only cookies.
- **Robust Backend API**: An Express/Node.js server connected to MongoDB, featuring graceful error handling and resilient database connection management.
- **Microservice-like Architecture**: Segregated into distinct `frontend`, `dashboard`, and `backend` applications managed in a single workspace.

## Tech Stack

- **Frontend & Dashboard**: React.js, React Router, Material UI / Custom CSS, Axios, Chart.js
- **Backend**: Node.js, Express.js, Mongoose, bcryptjs, JSON Web Tokens (JWT)
- **Database**: MongoDB
- **Workspace Management**: Concurrently (to run all services simultaneously)

## How to Run Locally

### 1. Prerequisites
Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (Running locally on `mongodb://127.0.0.1:27017` or an active MongoDB Atlas cluster)

### 2. Installation
Clone the repository and install all dependencies for the workspace:

```bash
git clone https://github.com/Omhari66/zerodha-clone.git
cd zerodha-clone
npm run install:all
```

*(Note: `npm run install:all` will automatically install dependencies in the root, `frontend`, `backend`, and `dashboard` folders.)*

### 3. Environment Setup
Configure your environment variables in the `backend` and `dashboard` directories.

**Backend (`backend/.env`):**
```env
MONGO_URL=mongodb://127.0.0.1:27017/zerodha
TOKEN_KEY=yourSuperSecretKey123
PORT=3002
```

**Dashboard (`dashboard/.env`):**
```env
PORT=3001
```

### 4. Start the Application
You can start the backend, frontend, and dashboard simultaneously with a single command from the root directory:

```bash
npm start
```

This will launch:
- **Frontend** on `http://localhost:3000`
- **Dashboard** on `http://localhost:3001`
- **Backend API** on `http://localhost:3002`

## License
This project is for educational purposes and is not affiliated with Zerodha.
