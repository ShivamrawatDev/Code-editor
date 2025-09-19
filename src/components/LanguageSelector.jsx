import React from 'react';
import './LanguageSelector.css';

const languages = [
  { id: 'python', name: 'Python', icon: '🐍' },
  { id: 'javascript', name: 'JavaScript', icon: '🟨' },
  { id: 'java', name: 'Java', icon: '☕' },
  { id: 'cpp', name: 'C++', icon: '⚙️' },
  { id: 'ruby', name: 'Ruby', icon: '💎' }
];

const LanguageSelector = ({ selectedLanguage, onLanguageChange, isDark }) => {
  return (
    <div className={`language-selector ${isDark ? 'dark' : ''}`}>
      <select 
        value={selectedLanguage} 
        onChange={(e) => onLanguageChange(e.target.value)}
        className="language-select"
      >
        {languages.map((lang) => (
          <option key={lang.id} value={lang.id}>
            {lang.icon} {lang.name}
          </option>
        ))}
      </select>
      <div className="selected-language">
        {languages.find(l => l.id === selectedLanguage)?.icon}
      </div>
    </div>
  );
};

export default LanguageSelector;