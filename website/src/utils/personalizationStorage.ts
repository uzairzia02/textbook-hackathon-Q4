// This is a placeholder for client-side storage of personalization data.

export const savePersonalizationData = (data) => {
  console.log('Saving personalization data to localStorage:', data);
  localStorage.setItem('personalization-data', JSON.stringify(data));
};

export const loadPersonalizationData = () => {
  console.log('Loading personalization data from localStorage');
  const data = localStorage.getItem('personalization-data');
  return data ? JSON.parse(data) : null;
};
