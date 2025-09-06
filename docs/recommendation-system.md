# Problem Recommendation System

This document outlines our approach to recommending problems based on Codeforces ratings and user progress.

## Recommendation Algorithm

### User Rating Calculation
- Users start at rating 800
- Solving a problem increases rating by a factor related to problem difficulty
- Unsolved problems after attempts slightly decrease rating
- Consistent practice provides rating bonuses

### Problem Selection Criteria
1. **Current Skill Level**: Problems rated within ±200 of user's current rating
2. **Weak Areas**: Problems targeting topics where user has lower success rate
3. **Progression Path**: Gradually increasing difficulty as user improves
4. **Variety**: Balanced mix of different problem types

### Rating-Based Problem Sets

#### Rating 800-1000 Problems
- A+B problems
- Basic array manipulation
- Simple string operations
- Basic conditionals

#### Rating 1000-1200 Problems
- Sorting challenges
- Simple brute force
- Basic greedy algorithms
- Elementary math problems

#### Rating 1200-1400 Problems
- Two pointers applications
- Prefix sum problems
- Basic recursion
- Implementation-heavy tasks

#### Rating 1400-1600 Problems
- Binary search applications
- Introduction to dynamic programming
- Queue/stack problems
- Basic graph representations

#### Rating 1600-1800 Problems
- Intermediate DP problems
- Graph traversal (BFS/DFS)
- Tree algorithms
- Number theory applications

#### Rating 1800-2000 Problems
- Advanced DP techniques
- Complex graph algorithms
- Segment trees
- Combinatorics problems

#### Rating 2000+ Problems
- Advanced data structures
- Complex mathematical problems
- Geometric algorithms
- Optimization challenges

## Video Integration

Each problem recommendation will be paired with:
- Direct links to relevant theory videos
- Walkthrough videos for similar problems
- Hint systems that reference video content