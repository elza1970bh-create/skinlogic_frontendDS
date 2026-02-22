import { useState, useEffect, useCallback } from 'react';
import { PartnerService } from '../services/partnerService';
import { Partner, LeadForm } from '../types';
import { useAnalytics } from '../../../hooks/useAnalytics';
import { handleApiError } from '../../../services/errorHandler';

export const usePartners = () => {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const { trackEvent } = useAnalytics();

  const loadPartners = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const data = await PartnerService.getPartners();
      setPartners(data);
    } catch (err) {
      const { message } = handleApiError(err);
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPartners();
  }, [loadPartners]);

  const selectPartner = useCallback(async (partner: Partner) => {
    setSelectedPartner(partner);
    await trackEvent('partner_selected', { partnerId: partner.id });
  }, [trackEvent]);

  const submitLead = useCallback(async (formData: LeadForm) => {
    try {
      await PartnerService.submitLead(formData);
      await trackEvent('lead_submitted', { partnerId: formData.partnerId });
      setSelectedPartner(null);
      return true;
    } catch (err) {
      const { message } = handleApiError(err);
      throw new Error(message);
    }
  }, [trackEvent]);

  return {
    partners,
    isLoading,
    error,
    selectedPartner,
    selectPartner,
    submitLead,
    refresh: loadPartners
  };
};