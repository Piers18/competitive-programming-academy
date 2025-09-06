// components/ProblemCard.js - Component to display individual problem cards
import React from 'react';
import './ProblemCard.css';

const ProblemCard = ({ problem }) => {
  // Function to determine rating color class
  const getRatingClass = (rating) => {
    if (rating < 1200) return 'rating-green';
    if (rating < 1600) return 'rating-blue';
    if (rating < 2000) return 'rating-purple';
    if (rating < 2400) return 'rating-orange';
    return 'rating-red';
  };

  return (
    <div className="problem-card">
      <h3>{problem.title}</h3>
      <p>{problem.description}</p>
      <div className="problem-footer">
        <span className={`rating ${getRatingClass(problem.rating)}`}>
          {problem.rating}
        </span>
        <a href="#" className="btn">
          Watch Video
        </a>
      </div>
    </div>
  );
};

export default ProblemCard;