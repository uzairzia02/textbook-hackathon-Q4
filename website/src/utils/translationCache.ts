// This is a placeholder for a client-side translation cache.

const cache = new Map();

export const getCachedTranslation = (text, targetLanguage) => {
  const key = `${targetLanguage}:${text}`;
  return cache.get(key);
};

export const setCachedTranslation = (text, targetLanguage, translation) => {
  const key = `${targetLanguage}:${text}`;
  cache.set(key, translation);
};
