import React, { useState, useEffect } from 'react';
import Navbar from './components/navbar.jsx';
import LanguageSelector from './components/LanguageSelector';
import CodeInput from './components/CodeInput';
import CodeOutput from './components/CodeOutput';
import About from './components/About';
import { executeCode } from './utils/piston';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState('python');
  const [code, setCode] = useState('# Write your code here\nprint("Hello, World!")');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [showAbout, setShowAbout] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Language selection is now handled in LanguageSelector component

  const handleRun = async () => {
    setIsRunning(true);
    setOutput('Running code...');
    setError('');
    
    try {
      const result = await executeCode(selectedLanguage, code);
      if (result.error) {
        setError(result.error);
        setOutput('');
      } else {
        setOutput(result.output);
        setError('');
      }
    } catch (error) {
      setError('Failed to execute code. Please try again.');
      console.error('Execution error:', error);
    } finally {
      setIsRunning(false);
    }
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
      transition: 'all 0.3s ease',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} onAboutClick={() => setShowAbout(!showAbout)} />
      
      {showAbout ? (
        <About isDark={darkMode} onAboutClick={() => setShowAbout(false)} />
      ) : (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <LanguageSelector
              selectedLanguage={selectedLanguage}
              onLanguageChange={setSelectedLanguage}
              isDark={darkMode}
            />
          </div>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: isMobile ? '1fr' : '1fr 400px',
            gridTemplateRows: isMobile ? 'minmax(300px, 60vh) auto' : '1fr',
            gap: '1rem',
            flex: 1,
            overflow: 'hidden',
            maxHeight: 'calc(100vh - 120px)',
            position: 'relative'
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
              error={error}
              isRunning={isRunning}
              isDark={darkMode}
              setOutput={setOutput}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;