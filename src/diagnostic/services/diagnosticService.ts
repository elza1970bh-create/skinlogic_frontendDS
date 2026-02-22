import { api } from '../../../services/api';
import { DiagnosticForm, AnalysisResult } from '../types';

export class DiagnosticService {
  static async analyze(formData: DiagnosticForm): Promise<AnalysisResult> {
    return api.post<AnalysisResult>('/diagnostics/analyze', formData);
  }
}