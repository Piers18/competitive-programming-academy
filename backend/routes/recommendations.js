// routes/recommendations.js - API routes for problem recommendations
const express = require('express');
const router = express.Router();
const ProblemRecommender = require('../recommender');

// Mock data (would be replaced with database in real implementation)
const users = {
  1: { 
    id: 1, 
    username: 'user1', 
    currentRating: 1200,
    solvedProblems: [1, 2],
    categoryProficiency: {
      'arrays': 30,
      'sorting': 40,
      'dp': 70,
      'graphs': 80
    },
    recentRecommendations: []
  }
};

const problems = [
  { id: 1, title: 'A+B Problem', rating: 800, category: 'implementation' },
  { id: 2, title: 'Array Operations', rating: 900, category: 'arrays' },
  { id: 3, title: 'Sorting Challenge', rating: 1100, category: 'sorting' },
  { id: 4, title: 'Binary Search', rating: 1300, category: 'binary-search' },
  { id: 5, title: 'Dynamic Programming', rating: 1500, category: 'dp' },
  { id: 6, title: 'Graph Traversal', rating: 1700, category: 'graphs' },
  { id: 7, title: 'Segment Tree', rating: 1900, category: 'data-structures' },
  { id: 8, title: 'Math Problem', rating: 1400, category: 'math' },
  { id: 9, title: 'Greedy Algorithm', rating: 1200, category: 'greedy' },
  { id: 10, title: 'String Processing', rating: 1000, category: 'strings' }
];

const recommender = new ProblemRecommender();

// Get recommendations for a user
router.get('/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  const user = users[userId];
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  try {
    const recommendations = recommender.recommendProblems(user, problems, 5);
    
    res.json({
      userId: user.id,
      username: user.username,
      currentRating: user.currentRating,
      recommendations: recommendations.map(rec => ({
        id: rec.id,
        title: rec.title,
        rating: rec.rating,
        category: rec.category,
        score: Math.round(rec.score * 100) / 100
      }))
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate recommendations' });
  }
});

// Provide feedback on a recommendation
router.post('/feedback', (req, res) => {
  const { userId, problemId, feedback } = req.body;
  
  // Validate input
  if (!userId || !problemId || !feedback) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  const user = users[userId];
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  // In a real implementation, we would store this feedback
  // and use it to improve our recommendation algorithm
  
  res.json({ success: true, message: 'Feedback recorded' });
});

module.exports = router;