import React from 'react';
import './CodeInput.css';

const CodeInput = ({ code, setCode, isDark, language, onRun }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const value = e.target.value;
      e.target.value = value.substring(0, start) + '    ' + value.substring(end);
      e.target.selectionStart = e.target.selectionEnd = start + 4;
    }
  };

  return (
    <div className={`code-input-container ${isDark ? 'dark' : ''}`}>
      <div className="code-header">
        <span className="file-name">main.{language}</span>
        <div className="editor-controls">
          <button className="run-btn" onClick={onRun}>
            ▶ Run
          </button>
        </div>
      </div>
      <div className="editor-wrapper">
        <div className="line-numbers">
          {code.split('\n').map((_, i) => (
            <div key={i} className="line-number">{i + 1}</div>
          ))}
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={handleKeyDown}
          className="code-textarea"
          spellCheck="false"
          placeholder={`Write your ${language} code here...`}
        />
      </div>
    </div>
  );
};

export default CodeInput;