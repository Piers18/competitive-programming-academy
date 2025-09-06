# Backend Structure

This directory contains the backend services for the Competitive Programming Academy.

## Components

1. **User Management Service**
   - User registration and authentication
   - Profile management
   - Rating tracking

2. **Content Management Service**
   - Video content storage and delivery
   - Problem database
   - Curriculum management

3. **Recommendation Engine**
   - Problem recommendation algorithm
   - Progress tracking
   - Skill assessment

4. **Progress Tracking Service**
   - User problem solving history
   - Rating calculation
   - Achievement system

## API Endpoints

### User Management
- POST /api/users/register
- POST /api/users/login
- GET /api/users/profile
- PUT /api/users/profile

### Content Management
- GET /api/videos
- GET /api/videos/{id}
- GET /api/problems
- GET /api/problems/{id}

### Recommendation Engine
- GET /api/recommendations
- POST /api/progress
- GET /api/rating

### Progress Tracking
- GET /api/progress
- POST /api/progress/solved
- GET /api/leaderboard