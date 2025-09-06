# User Progress Tracking System

This document details the implementation of our user progress tracking and rating system.

## Rating Calculation Algorithm

### Base Rating System
- New users start at rating 800
- Problems are categorized by Codeforces-style ratings (800-3000+)

### Rating Changes
1. **Solving a Problem**:
   - Solved problem with rating ≥ user rating: +1 to +5 points
   - Solved problem with rating < user rating: 0 to +2 points
   - Points awarded based on difference between problem rating and user rating

2. **Unsolved Problems**:
   - Attempted but unsolved problem: 0 points
   - Multiple failed attempts: -1 point (max -3 per problem)

3. **Consistency Bonuses**:
   - Solve 3+ problems in a week: +2 points
   - Solve 5+ problems in a week: +5 points
   - Solve 10+ problems in a week: +10 points

### Rating Categories
- **800-1000**: Beginner
- **1100-1300**: Easy
- **1400-1600**: Medium
- **1700-1900**: Hard
- **2000-2200**: Expert
- **2300+**: Master

## Progress Tracking Features

### Problem Status Tracking
- Unsolved
- Attempted
- Solved
- Mastered

### Time Tracking
- Time spent on each problem
- Overall practice time
- Streak tracking (consecutive days of practice)

### Skill Assessment
- Category-wise performance
- Weak area identification
- Improvement tracking over time

## Implementation Plan

### Database Models
1. **User Model**:
   - ID, username, email, password
   - Current rating
   - Registration date
   - Last active date

2. **Problem Model**:
   - ID, Codeforces ID, title
   - Rating, category
   - Difficulty level

3. **Progress Model**:
   - User ID, Problem ID
   - Status, attempts
   - Time spent
   - Solved date

### API Endpoints
1. **GET /api/users/{id}/rating**: Get current user rating
2. **POST /api/progress**: Update user progress
3. **GET /api/users/{id}/progress**: Get user progress summary
4. **GET /api/users/{id}/stats**: Get detailed user statistics

### Rating Update Logic
```javascript
function updateRating(userId, problemId, status) {
  const user = getUserById(userId);
  const problem = getProblemById(problemId);
  
  let ratingChange = 0;
  
  if (status === 'solved') {
    const ratingDiff = problem.rating - user.currentRating;
    
    if (ratingDiff >= 0) {
      // Problem is harder or equal to user rating
      ratingChange = Math.min(5, Math.floor(ratingDiff / 100) + 1);
    } else {
      // Problem is easier than user rating
      ratingChange = Math.max(0, Math.floor(ratingDiff / 200) + 2);
    }
  } else if (status === 'unsolved') {
    // Small penalty for unsolved problems after multiple attempts
    const attempts = getAttempts(userId, problemId);
    if (attempts > 3) {
      ratingChange = -1;
    }
  }
  
  updateUserRating(userId, ratingChange);
  return user.currentRating + ratingChange;
}
```

## Leaderboard System

### Ranking Criteria
1. Current rating (primary)
2. Number of problems solved (secondary)
3. Time registered (tertiary - earlier is better)

### Leaderboard Updates
- Real-time updates for rating changes
- Daily snapshots for historical tracking
- Category-specific leaderboards