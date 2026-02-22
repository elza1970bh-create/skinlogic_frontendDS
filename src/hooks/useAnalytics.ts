import { useCallback } from 'react';
import { api } from '../services/api';

export const useAnalytics = () => {
  const trackEvent = useCallback(async (eventName: string, data?: any) => {
    try {
      await api.post('/analytics/track', {
        event: eventName,
        data,
        timestamp: new Date().toISOString(),
        url: window.location.href,
        userAgent: navigator.userAgent
      });
    } catch (error) {
      console.debug('Analytics error:', error);
    }
  }, []);

  return { trackEvent };
};