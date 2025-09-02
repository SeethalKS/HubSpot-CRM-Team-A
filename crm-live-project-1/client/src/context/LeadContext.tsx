import React, { createContext, useState, useEffect } from 'react';
import {
  leadSource,
  SingleLead,
  CreateLeadBody,
  LeadResponse,
} from '../types/leads';
import {
  fetchLeads,
  fetchLeadById,
  createLeadData,
  updateLeadData,
  isLeadContactTaken,
} from '../utils/api/leads/leadsActivities';

interface LeadContextType {
  leads: SingleLead[];
  updateLead: (id: string, lead: CreateLeadBody) => Promise<void>;
  addLead: (payload: CreateLeadBody) => Promise<CreateLeadBody>;
  fetchLeadById: (id: string, source: leadSource) => Promise<SingleLead | null>;
  checkContactExists: (
    email: string,
    phone: string,
  ) => Promise<{ emailTaken: boolean; phoneTaken: boolean }>;
  refreshLeads: () => Promise<void>;
  loading: boolean;
}

export const LeadContext = createContext<LeadContextType | undefined>(
  undefined,
);

export const LeadProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [leads, setLeads] = useState<SingleLead[]>([]);
  const [loading, setLoading] = useState(true);

  const loadLeads = async () => {
    setLoading(true);
    try {
      const res: SingleLead[] = await fetchLeads();
      setLeads(res);
    } catch (error) {
      console.error('Error fetching leads:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const addLead = async (payload: CreateLeadBody): Promise<LeadResponse> => {
    return await createLeadData(payload);
  };

  const updateLead = async (
    id: string,
    lead: Partial<CreateLeadBody>,
  ): Promise<void> => {
    try {
      const updatedLead = await updateLeadData(id, lead);

      if (!updatedLead || !updatedLead.id) {
        console.warn(`Invalid response while updating lead ${id}`);
        return;
      }

      setLeads((prev) =>
        prev.map((existing) => (existing.id === id ? updatedLead : existing)),
      );
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : JSON.stringify(error);
      console.error(`Error updating lead ${id}: ${message}`);
    }
  };

  const fetchLeadByIdWrapper = async (
    id: string,
    source: leadSource,
  ): Promise<SingleLead | null> => {
    try {
      const lead = await fetchLeadById(id, source);
      return lead;
    } catch (error) {
      console.error(`Error fetching lead with ID ${id}:`, error);
      return null;
    }
  };

  const checkContactExists = async (
    email: string,
    phone: string,
  ): Promise<{ emailTaken: boolean; phoneTaken: boolean }> => {
    try {
      return await isLeadContactTaken(email, phone);
    } catch (error) {
      console.error('Error checking contact availability:', error);
      return { emailTaken: false, phoneTaken: false };
    }
  };

  return (
    <LeadContext.Provider
      value={{
        leads,
        addLead,
        updateLead,
        fetchLeadById: fetchLeadByIdWrapper,
        checkContactExists,
        refreshLeads: loadLeads,
        loading,
      }}
    >
      {children}
    </LeadContext.Provider>
  );
};
