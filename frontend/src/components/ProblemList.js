// components/ProblemList.js - Component to display recommended problems
import React from 'react';
import ProblemCard from './ProblemCard';
import './ProblemList.css';

const ProblemList = () => {
  // Sample data - would come from API in real implementation
  const problems = [
    {
      id: 1,
      title: 'Array Operations',
      description: 'Learn fundamental array operations and algorithms',
      rating: 800,
      category: 'arrays'
    },
    {
      id: 2,
      title: 'Sorting Algorithms',
      description: 'Master various sorting techniques',
      rating: 1200,
      category: 'sorting'
    },
    {
      id: 3,
      title: 'Dynamic Programming',
      description: 'Introduction to DP concepts',
      rating: 1600,
      category: 'dp'
    },
    {
      id: 4,
      title: 'Graph Traversal',
      description: 'BFS and DFS implementations',
      rating: 2000,
      category: 'graphs'
    }
  ];

  return (
    <div className="problem-list-container">
      <h2>Recommended Problems</h2>
      <div className="problem-list">
        {problems.map(problem => (
          <ProblemCard key={problem.id} problem={problem} />
        ))}
      </div>
    </div>
  );
};

export default ProblemList;