import React, { useState, useEffect } from 'react';
import { getRuntimes } from '../utils/piston';
import './LanguageSelector.css';

const baseLanguages = [
  { id: 'python', name: 'Python' },
  { id: 'javascript', name: 'JavaScript' },
  { id: 'java', name: 'Java' },
  { id: 'cpp', name: 'C++' },
  { id: 'ruby', name: 'Ruby' }
];

const LanguageSelector = ({ selectedLanguage, onLanguageChange, isDark }) => {
  const [languages, setLanguages] = useState(baseLanguages);

  useEffect(() => {
    const fetchVersions = async () => {
      try {
        const runtimes = await getRuntimes();
        const updatedLanguages = baseLanguages.map(lang => {
          const runtime = runtimes.find(r => r.language === lang.id);
          return {
            ...lang,
            version: runtime?.version
          };
        });
        setLanguages(updatedLanguages);
      } catch (error) {
        console.error('Error fetching runtime versions:', error);
      }
    };

    fetchVersions();
  }, []);

  return (
    <div className={`language-selector ${isDark ? 'dark' : ''}`}>
      <select 
        value={selectedLanguage} 
        onChange={(e) => onLanguageChange(e.target.value)}
        className="language-select"
      >
        {languages.map((lang) => (
          <option key={lang.id} value={lang.id}>
            {lang.name} {lang.version ? `(${lang.version})` : ''}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;