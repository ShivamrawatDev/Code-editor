import "./navbar.css";

function Navbar({ darkMode, setDarkMode }) {
  function toggleDarkMode() {
    setDarkMode(!darkMode);
  }
  return (
        <div style={{ 
      background: darkMode ? '#1a1a1a' : '#fff', 
      color: darkMode ? '#fff' : '#222', 
      padding: '1rem', 
      margin: 0, 
      border: 'none', 
      borderBottom: '1px solid ' + (darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'),
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      width: '100%',
      height: '64px'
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
      <div className="darkMode" onClick={toggleDarkMode}>
        <div className={`switch${darkMode ? ' dark' : ''}`}>
          <span className="mode"></span>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
