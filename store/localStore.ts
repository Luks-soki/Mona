
export const saveToStorage = (key: string, data: any) => {
  localStorage.setItem(`grok_${key}`, JSON.stringify(data));
};

export const getFromStorage = <T,>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(`grok_${key}`);
  return data ? JSON.parse(data) : defaultValue;
};

export const clearStorage = () => {
  const keys = Object.keys(localStorage).filter(k => k.startsWith('grok_'));
  keys.forEach(k => localStorage.removeItem(k));
};
