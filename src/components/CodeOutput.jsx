import React from 'react';
import './CodeOutput.css';

const CodeOutput = ({ output, isRunning, isDark }) => {
  return (
    <div className={`code-output-container ${isDark ? 'dark' : ''}`}>
      <div className="output-header">
        <span className="output-title">Output</span>
        <div className="output-controls">
          <button className="control-btn">Clear</button>
          <button className="control-btn">Copy</button>
        </div>
      </div>
      <div className="output-content">
        {isRunning ? (
          <div className="running-indicator">
            <div className="spinner"></div>
            Running code...
          </div>
        ) : (
          <pre className="output-text">{output}</pre>
        )}
      </div>
    </div>
  );
};

export default CodeOutput;