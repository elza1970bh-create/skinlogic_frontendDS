export type SkinType = 'dry' | 'oily' | 'combination' | 'normal' | 'sensitive';
export type SkinConcern = 'acne' | 'aging' | 'spots' | 'redness' | 'dehydration';

export interface DiagnosticForm {
  skinType: SkinType | '';
  concerns: SkinConcern[];
  age: number;
  allergies?: string[];
}

export interface AnalysisResult {
  score: number;
  recommendations: string[];
  warnings: string[];
  skinHealthScore: {
    hydration: number;
    elasticity: number;
    protection: number;
  };
}