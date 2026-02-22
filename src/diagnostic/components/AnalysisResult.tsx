import React from 'react';
import { AnalysisResult } from '../types';
import { CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface AnalysisResultProps {
  result: AnalysisResult;
  onRestart: () => void;
}

const AnalysisResultComponent: React.FC<AnalysisResultProps> = ({ result, onRestart }) => {
  const chartData = [
    { subject: 'Hidratação', value: result.skinHealthScore.hydration },
    { subject: 'Elasticidade', value: result.skinHealthScore.elasticity },
    { subject: 'Proteção', value: result.skinHealthScore.protection },
  ];

  return (
    <div className="card-premium max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-brand/10 rounded-full mb-4">
          <TrendingUp className="w-10 h-10 text-brand" />
        </div>
        <h2 className="text-3xl font-bold text-scientific mb-2">
          Análise Completa
        </h2>
        <div className="text-5xl font-bold text-brand mb-2">
          {result.score}%
        </div>
        <p className="text-gray-600">Score de Saúde da Pele</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Radar Chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <Radar
                name="Score"
                dataKey="value"
                stroke="#0D9488"
                fill="#0D9488"
                fillOpacity={0.3}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Recommendations */}
        <div>
          <h3 className="font-semibold mb-4 flex items-center">
            <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
            Recomendações
          </h3>
          <ul className="space-y-3 mb-6">
            {result.recommendations.map((rec, index) => (
              <li key={index} className="flex items-start">
                <span className="inline-block w-5 h-5 bg-green-100 text-green-600 rounded-full text-sm text-center mr-2 flex-shrink-0">
                  {index + 1}
                </span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>

          {result.warnings.length > 0 && (
            <>
              <h3 className="font-semibold mb-4 flex items-center">
                <AlertTriangle className="w-5 h-5 text-yellow-500 mr-2" />
                Atenção
              </h3>
              <ul className="space-y-2">
                {result.warnings.map((warning, index) => (
                  <li key={index} className="flex items-start text-yellow-700">
                    <span className="mr-2">•</span>
                    {warning}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <button onClick={onRestart} className="btn-primary w-full">
        Nova Análise
      </button>
    </div>
  );
};

export default AnalysisResultComponent;