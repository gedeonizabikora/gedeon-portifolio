const getBrowserInfo = () => {
  const ua = navigator.userAgent;
  if (ua.includes('Chrome')) return 'Chrome';
  if (ua.includes('Safari')) return 'Safari';
  if (ua.includes('Firefox')) return 'Firefox';
  if (ua.includes('Edge')) return 'Edge';
  return 'Browser';
};

const getDeviceType = () => {
  const width = window.innerWidth;
  if (width < 768) return 'Mobile';
  if (width < 1024) return 'Tablet';
  return 'Desktop';
};

export const logPageView = async (path: string = window.location.pathname) => {
  try {
    await fetch('/api/analytics/view', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        path,
        referrer: document.referrer || 'Direct',
        device: getDeviceType(),
        browser: getBrowserInfo()
      })
    });
  } catch (error) {
    console.warn('Analytics view registration offline', error);
  }
};

export const logClickEvent = async (elementId: string, text: string = '') => {
  try {
    await fetch('/api/analytics/click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        elementId,
        text,
        page: window.location.pathname
      })
    });
  } catch (error) {
    console.warn('Analytics click registration offline', error);
  }
};
