// ratingCalculator.js - Implementation of rating calculation algorithm
class RatingCalculator {
  static BASE_RATING = 800;
  
  /**
   * Calculate rating change when a user solves a problem
   * @param {number} userRating - Current user rating
   * @param {number} problemRating - Rating of the problem solved
   * @returns {number} Rating change
   */
  static calculateRatingChange(userRating, problemRating) {
    const ratingDiff = problemRating - userRating;
    let ratingChange = 0;
    
    if (ratingDiff >= 0) {
      // Problem is harder or equal to user rating
      ratingChange = Math.min(5, Math.floor(ratingDiff / 100) + 1);
    } else {
      // Problem is easier than user rating
      ratingChange = Math.max(0, Math.floor(ratingDiff / 200) + 2);
    }
    
    return ratingChange;
  }
  
  /**
   * Calculate rating change for unsolved problems
   * @param {number} attempts - Number of attempts made
   * @returns {number} Rating change (negative for penalties)
   */
  static calculateUnsolvedPenalty(attempts) {
    if (attempts > 3) {
      return -1;
    }
    return 0;
  }
  
  /**
   * Calculate consistency bonus
   * @param {number} problemsSolvedThisWeek - Number of problems solved in the last 7 days
   * @returns {number} Bonus points
   */
  static calculateConsistencyBonus(problemsSolvedThisWeek) {
    if (problemsSolvedThisWeek >= 10) {
      return 10;
    } else if (problemsSolvedThisWeek >= 5) {
      return 5;
    } else if (problemsSolvedThisWeek >= 3) {
      return 2;
    }
    return 0;
  }
  
  /**
   * Get user category based on rating
   * @param {number} rating - User's current rating
   * @returns {string} User category
   */
  static getUserCategory(rating) {
    if (rating < 1100) return 'Beginner';
    if (rating < 1400) return 'Easy';
    if (rating < 1700) return 'Medium';
    if (rating < 2000) return 'Hard';
    if (rating < 2300) return 'Expert';
    return 'Master';
  }
  
  /**
   * Update user rating based on activity
   * @param {Object} user - User object with current rating
   * @param {Array} activities - Array of activities (solved problems, etc.)
   * @returns {number} New rating
   */
  static updateUserRating(user, activities) {
    let ratingChange = 0;
    
    // Calculate rating changes for solved problems
    activities.forEach(activity => {
      if (activity.type === 'problemSolved') {
        ratingChange += this.calculateRatingChange(user.currentRating, activity.problemRating);
      } else if (activity.type === 'problemUnsolved') {
        ratingChange += this.calculateUnsolvedPenalty(activity.attempts);
      }
    });
    
    // Calculate consistency bonus
    const problemsThisWeek = activities.filter(a => 
      a.type === 'problemSolved' && 
      a.date >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    ).length;
    
    ratingChange += this.calculateConsistencyBonus(problemsThisWeek);
    
    return user.currentRating + ratingChange;
  }
}

module.exports = RatingCalculator;