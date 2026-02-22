import { api } from './api';

export const trackEvent = async (event: string, data?: any) => {
  try {
    await api.post('/analytics/track', {
      event,
      data,
      timestamp: new Date().toISOString(),
      url: window.location.href
    });
  } catch (error) {
    console.debug('Analytics error:', error);
  }
};

export const trackPageView = (path: string) => {
  trackEvent('page_view', { path });
};

export const trackClick = (element: string, details?: any) => {
  trackEvent('click', { element, ...details });
};