import React from 'react';
import { SkinType, SkinConcern, DiagnosticForm } from '../types';
import { AlertCircle } from 'lucide-react';

interface DiagnosticFormProps {
  onSubmit: (data: DiagnosticForm) => void;
  isLoading: boolean;
}

const skinTypes: { value: SkinType; label: string }[] = [
  { value: 'dry', label: 'Seca' },
  { value: 'oily', label: 'Oleosa' },
  { value: 'combination', label: 'Mista' },
  { value: 'normal', label: 'Normal' },
  { value: 'sensitive', label: 'Sensível' }
];

const concerns: { value: SkinConcern; label: string }[] = [
  { value: 'acne', label: 'Acne' },
  { value: 'aging', label: 'Envelhecimento' },
  { value: 'spots', label: 'Manchas' },
  { value: 'redness', label: 'Vermelhidão' },
  { value: 'dehydration', label: 'Desidratação' }
];

const DiagnosticFormComponent: React.FC<DiagnosticFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = React.useState<DiagnosticForm>({
    skinType: '',
    concerns: [],
    age: 25,
    allergies: []
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const toggleConcern = (concern: SkinConcern) => {
    setFormData(prev => ({
      ...prev,
      concerns: prev.concerns.includes(concern)
        ? prev.concerns.filter(c => c !== concern)
        : [...prev.concerns, concern]
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="card-premium max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-scientific mb-6">Análise da Pele</h2>
      
      {/* Skin Type */}
      <div className="mb-6">
        <label className="block font-medium mb-2">Tipo de Pele *</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {skinTypes.map(type => (
            <button
              key={type.value}
              type="button"
              onClick={() => setFormData(prev => ({ ...prev, skinType: type.value }))}
              className={`p-3 rounded-xl border transition-all ${
                formData.skinType === type.value
                  ? 'border-brand bg-brand/10 text-brand'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Concerns */}
      <div className="mb-6">
        <label className="block font-medium mb-2">Preocupações (múltiplas)</label>
        <div className="grid grid-cols-2 gap-3">
          {concerns.map(concern => (
            <button
              key={concern.value}
              type="button"
              onClick={() => toggleConcern(concern.value)}
              className={`p-3 rounded-xl border transition-all ${
                formData.concerns.includes(concern.value)
                  ? 'border-brand bg-brand/10 text-brand'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {concern.label}
            </button>
          ))}
        </div>
      </div>

      {/* Age */}
      <div className="mb-6">
        <label className="block font-medium mb-2">Idade</label>
        <input
          type="number"
          min="0"
          max="120"
          value={formData.age}
          onChange={(e) => setFormData(prev => ({ ...prev, age: parseInt(e.target.value) }))}
          className="input-field"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={!formData.skinType || isLoading}
        className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Analisando...' : 'Iniciar Análise'}
      </button>

      {/* Info */}
      <div className="mt-4 flex items-start space-x-2 text-sm text-gray-500">
        <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
        <p>
          Esta análise é baseada em algoritmos avançados e informações fornecidas.
          Consulte sempre um dermatologista para diagnósticos precisos.
        </p>
      </div>
    </form>
  );
};

export default DiagnosticFormComponent;