import React from 'react';
import SeoHead from '../../../components/SeoHead';
import DiagnosticForm from '../components/DiagnosticForm';
import AnalysisResult from '../components/AnalysisResult';
import { useDiagnostic } from '../hooks/useDiagnostic';
import LoadingSpinner from '../../../components/LoadingSpinner';

const DiagnosticPage: React.FC = () => {
  const { analyze, reset, result, isLoading, error } = useDiagnostic();

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Analisando sua pele..." />;
  }

  return (
    <>
      <SeoHead 
        title="Diagnóstico Dermatológico | SkinLogic"
        description="Faça uma análise completa da sua pele e receba recomendações personalizadas baseadas em ciência."
      />
      
      <div className="py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl">
            {error}
          </div>
        )}
        
        {!result ? (
          <DiagnosticForm onSubmit={analyze} isLoading={isLoading} />
        ) : (
          <AnalysisResult result={result} onRestart={reset} />
        )}
      </div>
    </>
  );
};

export default DiagnosticPage;