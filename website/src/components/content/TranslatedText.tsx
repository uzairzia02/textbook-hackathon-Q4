import React from 'react';

const TranslatedText = ({ children, language }) => {
  const isRtl = language === 'ur';
  return (
    <div dir={isRtl ? 'rtl' : 'ltr'}>
      {children}
    </div>
  );
};

export default TranslatedText;
