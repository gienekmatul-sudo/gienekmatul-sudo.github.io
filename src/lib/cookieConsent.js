const STORAGE_KEY = 'cookieConsent';

export const getCookieConsent = () => {
  if (typeof window === 'undefined') return null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (e) {
    console.error('Error reading cookie consent:', e);
    return null;
  }
};

export const setCookieConsent = (preference) => {
  if (typeof window === 'undefined') return;
  try {
    const value = {
      timestamp: new Date().toISOString(),
      ...preference
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    window.dispatchEvent(new Event('cookie-consent-updated'));
  } catch (e) {
    console.error('Error saving cookie consent:', e);
  }
};

export const hasCookieConsent = () => {
  return !!getCookieConsent();
};

export default {
  getCookieConsent,
  setCookieConsent,
  hasCookieConsent
};