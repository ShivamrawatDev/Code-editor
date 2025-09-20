import React from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import './CodeInput.css';

const CodeInput = ({ code, setCode, isDark, language, onRun }) => {
  const getLanguageExtension = () => {
    switch (language) {
      case 'javascript':
        return javascript({ jsx: true });
      case 'python':
        return python();
      default:
        return javascript();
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
        <CodeMirror
          value={code}
          theme={isDark ? 'dark' : 'light'}
          extensions={[getLanguageExtension()]}
          onChange={(value) => setCode(value)}
          style={{ height: '100%' }}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLineGutter: true,
            highlightSpecialChars: true,
            history: true,
            foldGutter: true,
            drawSelection: true,
            dropCursor: true,
            allowMultipleSelections: true,
            indentOnInput: true,
            syntaxHighlighting: true,
            bracketMatching: true,
            closeBrackets: true,
            autocompletion: true,
            rectangularSelection: true,
            crosshairCursor: true,
            highlightActiveLine: true,
            highlightSelectionMatches: true,
            closeBracketsKeymap: true,
            defaultKeymap: true,
            searchKeymap: true,
            historyKeymap: true,
            foldKeymap: true,
            completionKeymap: true,
            lintKeymap: true,
          }}
        />
      </div>
    </div>
  );
};

export default CodeInput;