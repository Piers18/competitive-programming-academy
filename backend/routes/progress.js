// routes/progress.js - API routes for progress tracking
const express = require('express');
const router = express.Router();
const RatingCalculator = require('../ratingCalculator');

// Mock data storage (would be replaced with database in real implementation)
const users = {
  1: { id: 1, username: 'user1', currentRating: 1200 }
};

const problems = {
  1: { id: 1, title: 'A+B Problem', rating: 800 },
  2: { id: 2, title: 'Sorting Arrays', rating: 1200 },
  3: { id: 3, title: 'Dynamic Programming', rating: 1600 }
};

const userProgress = {};

// Get user rating
router.get('/users/:userId/rating', (req, res) => {
  const userId = parseInt(req.params.userId);
  const user = users[userId];
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  res.json({
    userId: user.id,
    username: user.username,
    currentRating: user.currentRating,
    category: RatingCalculator.getUserCategory(user.currentRating)
  });
});

// Update user progress
router.post('/progress', (req, res) => {
  const { userId, problemId, status, attempts } = req.body;
  
  // Validate input
  if (!userId || !problemId || !status) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  const user = users[userId];
  const problem = problems[problemId];
  
  if (!user || !problem) {
    return res.status(404).json({ error: 'User or problem not found' });
  }
  
  // Initialize user progress if not exists
  if (!userProgress[userId]) {
    userProgress[userId] = [];
  }
  
  // Add progress entry
  userProgress[userId].push({
    problemId,
    status,
    attempts: attempts || 1,
    date: new Date()
  });
  
  // Calculate rating change
  let ratingChange = 0;
  if (status === 'solved') {
    ratingChange = RatingCalculator.calculateRatingChange(user.currentRating, problem.rating);
  } else if (status === 'unsolved') {
    ratingChange = RatingCalculator.calculateUnsolvedPenalty(attempts || 1);
  }
  
  // Update user rating
  user.currentRating += ratingChange;
  
  res.json({
    success: true,
    newRating: user.currentRating,
    ratingChange,
    category: RatingCalculator.getUserCategory(user.currentRating)
  });
});

// Get user progress summary
router.get('/users/:userId/progress', (req, res) => {
  const userId = parseInt(req.params.userId);
  
  if (!userProgress[userId]) {
    return res.json({ solved: 0, attempted: 0, totalProblems: Object.keys(problems).length });
  }
  
  const progress = userProgress[userId];
  const solved = progress.filter(p => p.status === 'solved').length;
  const attempted = progress.filter(p => p.status === 'attempted' || p.status === 'unsolved').length;
  
  res.json({
    solved,
    attempted,
    totalProblems: Object.keys(problems).length,
    successRate: solved / (solved + attempted) || 0
  });
});

module.exports = router;