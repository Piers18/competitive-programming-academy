# Problem Recommendation Algorithm

This document details the implementation of our problem recommendation system based on Codeforces ratings.

## Algorithm Overview

The recommendation algorithm will suggest problems to users based on:
1. Current user rating
2. Problem solving history
3. Skill assessment in different categories
4. Recommended progression path

## Recommendation Logic

### 1. Rating-Based Filtering
- Select problems within ±200 rating points of user's current rating
- Prioritize problems slightly above user's rating for growth
- Limit very easy problems (< user rating - 400) to maximum 10% of recommendations

### 2. Skill Gap Analysis
- Identify categories where user has lower success rates
- Prioritize problems in weak categories
- Balance between weakness improvement and overall progression

### 3. Progression Path
- Ensure gradual difficulty increase
- Mix of problem types to maintain engagement
- Introduce new concepts progressively

## Implementation Details

### User Proficiency Model
Each user will have a proficiency score for each category:
- Based on success rate in that category
- Weighted by problem ratings solved
- Updated with each problem attempt

### Recommendation Scoring
Each problem gets a recommendation score based on:

1. **Rating Fit** (40% weight):
   - Perfect match: rating within ±100 of user rating
   - Good match: rating within ±200 of user rating
   - Acceptable match: rating within ±300 of user rating

2. **Skill Development** (30% weight):
   - Higher score for problems in weak categories
   - Lower score for problems in strong categories
   - Zero score for problems in mastered categories

3. **Variety** (20% weight):
   - Avoid recommending same category consecutively
   - Promote diversity in problem types
   - Consider user's recent activity

4. **Progression** (10% weight):
   - Slight preference for problems just above current level
   - Encourage stepping out of comfort zone
   - Prevent recommending problems far beyond current ability

### Algorithm Steps

1. **Filter Problems**:
   - Remove problems already solved by user
   - Filter by rating range (user rating ± 300)
   - Filter by categories with sufficient problems

2. **Score Problems**:
   - Calculate rating fit score
   - Calculate skill development score
   - Calculate variety score
   - Calculate progression score
   - Combine into final recommendation score

3. **Sort and Select**:
   - Sort problems by recommendation score
   - Select top N problems (default 10)
   - Ensure diversity in categories

4. **Post-Processing**:
   - Adjust for consecutive recommendations
   - Apply final balancing

## Sample Implementation

```javascript
class ProblemRecommender {
  constructor() {
    this.RATING_RANGE = 300;
    this.PREFERRED_RANGE = 200;
    this.PERFECT_RANGE = 100;
  }
  
  /**
   * Generate problem recommendations for a user
   * @param {Object} user - User object with current rating and progress
   * @param {Array} problems - All available problems
   * @param {number} count - Number of recommendations to generate
   * @returns {Array} Recommended problems sorted by score
   */
  recommendProblems(user, problems, count = 10) {
    // Step 1: Filter problems
    const filteredProblems = this.filterProblems(user, problems);
    
    // Step 2: Score problems
    const scoredProblems = filteredProblems.map(problem => ({
      ...problem,
      score: this.calculateRecommendationScore(user, problem)
    }));
    
    // Step 3: Sort by score
    scoredProblems.sort((a, b) => b.score - a.score);
    
    // Step 4: Select top recommendations
    const recommendations = scoredProblems.slice(0, count);
    
    // Step 5: Post-process for diversity
    return this.ensureDiversity(recommendations);
  }
  
  /**
   * Filter problems based on user's current state
   * @param {Object} user - User object
   * @param {Array} problems - All problems
   * @returns {Array} Filtered problems
   */
  filterProblems(user, problems) {
    return problems.filter(problem => {
      // Skip already solved problems
      if (user.solvedProblems.includes(problem.id)) {
        return false;
      }
      
      // Filter by rating range
      const ratingDiff = Math.abs(problem.rating - user.currentRating);
      return ratingDiff <= this.RATING_RANGE;
    });
  }
  
  /**
   * Calculate recommendation score for a problem
   * @param {Object} user - User object
   * @param {Object} problem - Problem object
   * @returns {number} Recommendation score (0-100)
   */
  calculateRecommendationScore(user, problem) {
    const ratingScore = this.calculateRatingScore(user.currentRating, problem.rating);
    const skillScore = this.calculateSkillScore(user, problem);
    const varietyScore = this.calculateVarietyScore(user, problem);
    const progressionScore = this.calculateProgressionScore(user, problem);
    
    // Weighted combination
    return (
      ratingScore * 0.4 +
      skillScore * 0.3 +
      varietyScore * 0.2 +
      progressionScore * 0.1
    );
  }
  
  /**
   * Calculate rating fit score
   * @param {number} userRating - User's current rating
   * @param {number} problemRating - Problem rating
   * @returns {number} Score (0-100)
   */
  calculateRatingScore(userRating, problemRating) {
    const ratingDiff = Math.abs(problemRating - userRating);
    
    if (ratingDiff <= this.PERFECT_RANGE) {
      // Perfect range: 80-100 points
      return 100 - (ratingDiff / this.PERFECT_RANGE) * 20;
    } else if (ratingDiff <= this.PREFERRED_RANGE) {
      // Preferred range: 60-80 points
      return 80 - ((ratingDiff - this.PERFECT_RANGE) / (this.PREFERRED_RANGE - this.PERFECT_RANGE)) * 20;
    } else {
      // Acceptable range: 40-60 points
      return 60 - ((ratingDiff - this.PREFERRED_RANGE) / (this.RATING_RANGE - this.PREFERRED_RANGE)) * 20;
    }
  }
  
  // Additional methods would be implemented here...
}
```

## API Integration

### Endpoints
1. **GET /api/recommendations/:userId**: Get personalized problem recommendations
2. **POST /api/recommendations/feedback**: Provide feedback on recommendations
3. **GET /api/users/:userId/skill-assessment**: Get detailed skill assessment

### Response Format
```json
{
  "userId": 123,
  "recommendations": [
    {
      "problemId": 456,
      "title": "Binary Search Application",
      "rating": 1400,
      "category": "binary-search",
      "score": 92.5,
      "reason": "Matches your current rating and targets a skill gap"
    },
    // ... more recommendations
  ]
}
```

## Continuous Improvement

The algorithm will be improved over time by:
1. Collecting user feedback on recommendations
2. Analyzing which recommendations lead to successful problem solving
3. A/B testing different recommendation approaches
4. Incorporating time-based factors (recent activity, streaks, etc.)