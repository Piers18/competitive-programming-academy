// App.js - Main application component
import React from 'react';
import Header from './components/Header';
import ProblemList from './components/ProblemList';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <h1>Welcome to CP Academy</h1>
        <p>Improve your competitive programming skills and increase your Codeforces rating.</p>
        <ProblemList />
      </main>
    </div>
  );
}

export default App;