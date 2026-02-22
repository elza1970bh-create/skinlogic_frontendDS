import React, { createContext, useContext, useState, useCallback } from 'react';
import { api } from '../services/api';

interface LeadData {
  name: string;
  email: string;
  phone?: string;
  partnerId?: string;
}

interface LeadCaptureContextType {
  showLeadModal: boolean;
  setShowLeadModal: (show: boolean) => void;
  leadData: LeadData | null;
  setLeadData: (data: LeadData | null) => void;
  submitLead: (data: LeadData) => Promise<void>;
  isLoading: boolean;
}

const LeadCaptureContext = createContext<LeadCaptureContextType | undefined>(undefined);

export const LeadCaptureProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [leadData, setLeadData] = useState<LeadData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const submitLead = useCallback(async (data: LeadData) => {
    setIsLoading(true);
    try {
      await api.post('/leads', data);
      setShowLeadModal(false);
      setLeadData(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <LeadCaptureContext.Provider value={{
      showLeadModal,
      setShowLeadModal,
      leadData,
      setLeadData,
      submitLead,
      isLoading
    }}>
      {children}
    </LeadCaptureContext.Provider>
  );
};

export const useLeadCapture = () => {
  const context = useContext(LeadCaptureContext);
  if (!context) {
    throw new Error('useLeadCapture must be used within LeadCaptureProvider');
  }
  return context;
};