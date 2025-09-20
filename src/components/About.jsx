import React from 'react';
import './About.css';

const About = ({ isDark, onAboutClick }) => {
  return (
    <div className={`about-container ${isDark ? 'dark' : ''}`}>
      <button
        onClick={onAboutClick}
        className="go-back-button"
        style={{
          background: isDark ? '#333' : '#e0e0e0',
          border: 'none',
          color: isDark ? '#fff' : '#222',
          padding: '8px 16px',
          cursor: 'pointer',
          fontSize: '14px',
          borderRadius: '8px',
          transition: 'all 0.2s ease',
          boxShadow: isDark ? '0 2px 4px rgba(0,0,0,0.2)' : '0 2px 4px rgba(0,0,0,0.05)',
          transform: 'translateY(0)',
          fontFamily: "'Fira Code', monospace",
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          marginBottom: '20px'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-1px)';
          e.currentTarget.style.boxShadow = isDark ? 
            '0 4px 8px rgba(0,0,0,0.3)' : 
            '0 4px 8px rgba(0,0,0,0.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = isDark ? 
            '0 2px 4px rgba(0,0,0,0.2)' : 
            '0 2px 4px rgba(0,0,0,0.05)';
        }}
      >
        ← Go Back
      </button>
      <h1>About Code Editor</h1>
      <p>
        A simple online code editor built with React that allows you to write and execute 
        code in multiple programming languages using the Piston API.
      </p>
      
      <h2>Features</h2>
      <ul>
        <li>Write and execute code in multiple programming languages</li>
        <li>See code output in real-time</li>
        <li>Dark/Light mode for comfortable coding</li>
        <li>Clean and simple interface</li>
      </ul>

      <div className="repo-link">
        <a 
          href="https://github.com/ShivamrawatDev/Code-editor" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          View on GitHub →
        </a>
      </div>
    </div>
  );
};

export default About;