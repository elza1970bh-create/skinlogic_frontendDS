import { AppError } from './api';

export const handleApiError = (error: unknown) => {
  if (error instanceof AppError) {
    return {
      message: error.message,
      status: error.statusCode,
      code: error.code
    };
  }
  
  if (error instanceof Error) {
    return {
      message: error.message,
      status: 500,
      code: 'UNKNOWN_ERROR'
    };
  }
  
  return {
    message: 'Erro desconhecido',
    status: 500,
    code: 'UNKNOWN_ERROR'
  };
};

export const logError = (error: unknown, context?: any) => {
  const errorInfo = {
    timestamp: new Date().toISOString(),
    error: error instanceof Error ? {
      name: error.name,
      message: error.message,
      stack: error.stack
    } : error,
    context
  };
  
  console.error('[ERROR]', JSON.stringify(errorInfo, null, 2));
  
  if (process.env.NODE_ENV === 'production') {
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: 'error',
        data: errorInfo
      })
    }).catch(console.error);
  }
};