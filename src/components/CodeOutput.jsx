import React, { useState } from 'react';
import './CodeOutput.css';

const CodeOutput = ({ output, error, isRunning, isDark, setOutput }) => {
  const [copyStatus, setCopyStatus] = useState('');

  const handleClear = () => {
    setOutput('');
  };

  const handleCopy = async () => {
    const textToCopy = error || output;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopyStatus('Copied!');
      setTimeout(() => setCopyStatus(''), 2000);
    } catch {
      setCopyStatus('Failed to copy');
      setTimeout(() => setCopyStatus(''), 2000);
    }
  };

  return (
    <div className={`code-output-container ${isDark ? 'dark' : ''}`}>
      <div className="output-header">
        <span className="output-title">Output</span>
        <div className="output-controls">
          <button className="control-btn" onClick={handleClear} disabled={!output && !error}>Clear</button>
          <button className="control-btn" onClick={handleCopy} disabled={!output && !error}>
            {copyStatus || 'Copy'}
          </button>
        </div>
      </div>
      <div className="output-content">
        {isRunning ? (
          <div className="running-indicator">
            <div className="spinner"></div>
            Running code...
          </div>
        ) : (
          <pre className={`output-text ${error ? 'error' : ''}`}>{error || output}</pre>
        )}
      </div>
    </div>
  );
};

export default CodeOutput;