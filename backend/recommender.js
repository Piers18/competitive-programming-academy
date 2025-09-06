// recommender.js - Implementation of problem recommendation algorithm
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
      if (user.solvedProblems && user.solvedProblems.includes(problem.id)) {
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
  
  /**
   * Calculate skill development score based on user's proficiency
   * @param {Object} user - User object
   * @param {Object} problem - Problem object
   * @returns {number} Score (0-100)
   */
  calculateSkillScore(user, problem) {
    // If we don't have category proficiency data, return neutral score
    if (!user.categoryProficiency) {
      return 50;
    }
    
    // Get proficiency for this problem's category (0-100, lower is better)
    const proficiency = user.categoryProficiency[problem.category] || 50;
    
    // Invert proficiency (higher proficiency = lower need for practice)
    // Add some randomness to prevent overfitting
    const randomness = (Math.random() - 0.5) * 10;
    return Math.max(0, Math.min(100, (100 - proficiency) + randomness));
  }
  
  /**
   * Calculate variety score to ensure diverse recommendations
   * @param {Object} user - User object
   * @param {Object} problem - Problem object
   * @returns {number} Score (0-100)
   */
  calculateVarietyScore(user, problem) {
    // If we don't have recent recommendations data, return neutral score
    if (!user.recentRecommendations) {
      return 50;
    }
    
    // Count how many recent recommendations are in the same category
    const sameCategoryCount = user.recentRecommendations.filter(
      rec => rec.category === problem.category
    ).length;
    
    // Fewer same-category recommendations = higher score
    return Math.max(0, 100 - (sameCategoryCount * 25));
  }
  
  /**
   * Calculate progression score to encourage growth
   * @param {Object} user - User object
   * @param {Object} problem - Problem object
   * @returns {number} Score (0-100)
   */
  calculateProgressionScore(user, problem) {
    const ratingDiff = problem.rating - user.currentRating;
    
    // Slightly prefer problems just above current level
    if (ratingDiff > 0 && ratingDiff <= 200) {
      // Problems 0-200 points above rating: 60-100 points
      return 60 + (ratingDiff / 200) * 40;
    } else if (ratingDiff > 200) {
      // Problems much harder: 40-60 points
      return 60 - Math.min(20, (ratingDiff - 200) / 100);
    } else {
      // Easier problems: 20-60 points
      const easeFactor = Math.abs(ratingDiff) / 200;
      return Math.max(20, 60 - (easeFactor * 40));
    }
  }
  
  /**
   * Ensure diversity in recommendations
   * @param {Array} recommendations - Sorted recommendations
   * @returns {Array} Diversified recommendations
   */
  ensureDiversity(recommendations) {
    if (recommendations.length <= 1) return recommendations;
    
    const diversified = [];
    const usedCategories = new Set();
    
    // First pass: pick one from each category
    for (const problem of recommendations) {
      if (!usedCategories.has(problem.category)) {
        diversified.push(problem);
        usedCategories.add(problem.category);
      }
    }
    
    // Second pass: fill remaining slots with highest scoring problems
    const remainingSlots = Math.max(0, recommendations.length - diversified.length);
    const remainingRecommendations = recommendations.filter(
      problem => !diversified.includes(problem)
    ).slice(0, remainingSlots);
    
    return [...diversified, ...remainingRecommendations];
  }
}

module.exports = ProblemRecommender;