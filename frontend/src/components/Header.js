// components/Header.js - Navigation header component
import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">CP Academy</div>
      <nav className="nav-links">
        <a href="#problems">Problems</a>
        <a href="#courses">Courses</a>
        <a href="#leaderboard">Leaderboard</a>
        <a href="#login">Login</a>
      </nav>
    </header>
  );
};

export default Header;