import React, { useState } from 'react';

const TranslationToggle = () => {
  const [language, setLanguage] = useState('en');

  const handleToggle = () => {
    const newLanguage = language === 'en' ? 'ur' : 'en';
    setLanguage(newLanguage);
    // In a real app, you would trigger the translation service here.
    console.log('Language toggled to:', newLanguage);
  };

  return (
    <button onClick={handleToggle}>
      {language === 'en' ? 'Switch to Urdu' : 'Switch to English'}
    </button>
  );
};

export default TranslationToggle;
