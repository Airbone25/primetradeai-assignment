# Project Name

This project is a full-stack web application consisting of a React frontend and a Node.js/Express backend with MongoDB. It features user authentication (JWT) and a dashboard to manage projects.

## Project Structure

The repository is organized into two main directories:
- `client/`: Contains the React frontend application.
- `server/`: Contains the Node.js Express backend API.

## Features

- **User Authentication:** Registration and Login using JWT and bcrypt.
- **Frontend:** Built with React, React Router, Axios, and React Toastify.
- **Backend:** Node.js, Express, MongoDB (Mongoose).
- **Validation:** Server-side request validation using Joi and email-validator.

## Prerequisites

- Node.js installed
- MongoDB instance running

## Getting Started

### Server Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` directory and add the following variables:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```
4. Start the server (development mode with Nodemon):
   ```bash
   npm run dev
   ```

### Client Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```

The frontend will run on `http://localhost:3000` and the backend will run on `http://localhost:5000`.

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register`: Register a new user.
- `POST /login`: Authenticate and receive a JWT.

### Projects (`/api/projects`)
- Includes endpoints to manage projects (protected by JWT authentication).

## License

ISC
