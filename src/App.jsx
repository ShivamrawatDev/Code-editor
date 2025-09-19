import React, { useState } from 'react';
import Navbar from './components/navbar.jsx';
import LanguageSelector from './components/LanguageSelector';
import CodeInput from './components/CodeInput';
import CodeOutput from './components/CodeOutput';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState('python');
  const [code, setCode] = useState('# Write your code here\nprint("Hello, World!")');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = async () => {
    setIsRunning(true);
    setOutput('Running code...');
    // Simulate code execution
    setTimeout(() => {
      setOutput('Hello, World!\n');
      setIsRunning(false);
    }, 1000);
  };

  return (
    <div className="app-container" style={{
      background: darkMode ? '#1a1a1a' : '#fff',
      width: '100%',
      height: '100vh',
      margin: 0,
      padding: 0,
      border: 'none',
      color: darkMode ? '#fff' : '#222',
      transition: 'background 0.3s, color 0.3s',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '0.5rem' }}>
        <div style={{ padding: '0.5rem' }}>
          <LanguageSelector
            selectedLanguage={selectedLanguage}
            onLanguageChange={setSelectedLanguage}
            isDark={darkMode}
          />
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 350px',
          gap: '0.5rem',
          flex: 1,
          minHeight: 0,
          padding: '0.5rem',
          overflow: 'hidden'
        }}>
          <CodeInput
            code={code}
            setCode={setCode}
            isDark={darkMode}
            language={selectedLanguage}
            onRun={handleRun}
          />
          <CodeOutput
            output={output}
            isRunning={isRunning}
            isDark={darkMode}
          />
        </div>
      </div>
    </div>
  );
}

export default App;