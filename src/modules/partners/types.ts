export interface Partner {
  id: string;
  name: string;
  logo?: string;
  website?: string;
  commission?: number;
  active: boolean;
}

export interface LeadForm {
  name: string;
  email: string;
  phone?: string;
  partnerId: string;
}