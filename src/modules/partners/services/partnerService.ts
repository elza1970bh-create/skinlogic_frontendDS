import { api } from '../../../services/api';
import { Partner, LeadForm } from '../types';

export class PartnerService {
  static async getPartners(): Promise<Partner[]> {
    return api.get<Partner[]>('/partners');
  }

  static async submitLead(formData: LeadForm): Promise<void> {
    return api.post('/leads', formData);
  }
}