import { useState, useCallback } from 'react';
import { DiagnosticService } from '../services/diagnosticService';
import { DiagnosticForm, AnalysisResult } from '../types';
import { useAnalytics } from '../../../hooks/useAnalytics';
import { handleApiError, logError } from '../../../services/errorHandler';

export const useDiagnostic = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { trackEvent } = useAnalytics();

  const analyze = useCallback(async (formData: DiagnosticForm) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const analysisResult = await DiagnosticService.analyze(formData);
      setResult(analysisResult);
      
      // Track successful analysis
      await trackEvent('analysis_completed', {
        score: analysisResult.score,
        skinType: formData.skinType
      });
      
      return analysisResult;
    } catch (err) {
      const { message } = handleApiError(err);
      setError(message);
      logError(err, { formData });
      
      // Track error
      await trackEvent('analysis_error', { error: message });
      
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [trackEvent]);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return {
    analyze,
    reset,
    result,
    isLoading,
    error
  };
};