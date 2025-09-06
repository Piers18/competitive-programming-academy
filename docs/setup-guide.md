# Development Setup Guide

This guide will help you set up the Competitive Programming Academy development environment.

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 14 or higher)
- npm (usually comes with Node.js)
- Git

## Initial Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd competitive-programming-academy
   ```

2. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   cd ..
   ```

3. Install backend dependencies:
   ```bash
   cd backend
   npm install
   cd ..
   ```

## Running the Application

### Backend Server

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. The backend server will start on port 5000 by default.

### Frontend Development Server

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. The frontend development server will start on port 3000 by default.

### Running Both Servers

For development, you'll typically want to run both servers simultaneously. You can do this by opening two terminal windows and starting each server in its respective directory.

Alternatively, you can use a process manager like `concurrently`:

1. Install concurrently globally:
   ```bash
   npm install -g concurrently
   ```

2. From the root directory, run:
   ```bash
   npm run dev
   ```

## Project Structure

```
competitive-programming-academy/
├── frontend/              # React frontend application
│   ├── src/               # Source code
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   └── ...            # Other frontend files
│   └── package.json       # Frontend dependencies
├── backend/               # Node.js backend server
│   ├── routes/            # API route handlers
│   └── package.json       # Backend dependencies
├── content/               # Video and problem content
├── docs/                  # Documentation files
└── package.json           # Root package.json
```

## Development Workflow

1. Create a new branch for your feature:
   ```bash
   git checkout -b feature-name
   ```

2. Make your changes to the codebase.

3. Test your changes locally.

4. Commit your changes:
   ```bash
   git add .
   git commit -m "Description of changes"
   ```

5. Push your branch:
   ```bash
   git push origin feature-name
   ```

6. Create a pull request on GitHub.

## API Documentation

The backend provides the following API endpoints:

### Progress Tracking
- `GET /api/progress/users/:userId/rating` - Get user rating
- `POST /api/progress/progress` - Update user progress
- `GET /api/progress/users/:userId/progress` - Get user progress summary

### Recommendations
- `GET /api/recommendations/:userId` - Get problem recommendations
- `POST /api/recommendations/feedback` - Provide recommendation feedback

## Environment Variables

The application uses the following environment variables:

- `PORT` - Port for the backend server (default: 5000)
- `NODE_ENV` - Environment (development/production)

## Troubleshooting

### Common Issues

1. **Port already in use**: Change the PORT environment variable or stop the process using the port.

2. **Dependency issues**: Delete `node_modules` folders and `package-lock.json` files, then reinstall dependencies.

3. **CORS errors**: Ensure both frontend and backend servers are running and the frontend is configured to communicate with the backend.

### Getting Help

If you encounter issues not covered in this guide, please:
1. Check the GitHub issues for similar problems
2. Create a new issue with detailed information about the problem
3. Reach out to the development team