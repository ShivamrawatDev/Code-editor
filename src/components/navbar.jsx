import "./navbar.css";

function Navbar({ darkMode, setDarkMode, onAboutClick }) {
  function toggleDarkMode() {
    setDarkMode(!darkMode);
  }
  return (
        <div style={{ 
      background: darkMode ? '#1a1a1a' : '#fff', 
      color: darkMode ? '#fff' : '#222', 
      padding: window.innerWidth <= 480 ? '0.75rem' : '1rem', 
      margin: 0, 
      border: 'none', 
      borderBottom: '1px solid ' + (darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'),
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      width: '100%',
      height: window.innerWidth <= 480 ? '56px' : '64px'
    }}>
      <h1 className="Logo" style={{
        color: darkMode ? '#fff' : '#222',
        fontFamily: 'Poppins, Segoe UI, Arial, sans-serif',
        letterSpacing: '2px',
        fontWeight: 900,
        fontSize: '2.2rem',
        display: 'flex',
        alignItems: 'center'
      }}>
        CodeEditor
      </h1>
      <div className="nav-controls">
        <button 
          className="about-link"
          onClick={onAboutClick}
          style={{
            background: 'transparent',
            border: 'none',
            padding: '10px 20px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '700',
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            backgroundImage: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
            transform: 'translateY(0)',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-1px) scale(1.05)';
            e.currentTarget.style.textShadow = '2px 4px 8px rgba(14, 165, 233, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)';
            e.currentTarget.style.textShadow = '2px 2px 4px rgba(0,0,0,0.1)';
          }}
        >
          About
        </button>
        <div className="darkMode" onClick={toggleDarkMode}>
          <div className={`switch${darkMode ? ' dark' : ''}`}>
            <span className="mode"></span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
