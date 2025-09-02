import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  fetchCompanies,
  createCompany,
  updateCompany,
} from '../utils/api/Companies/companies';
import { Company } from '../types/company';

interface CompanyContextType {
  companies: Company[];
  getCompanyById: (id: string | number) => Company | undefined;
  refreshCompanies: () => void;
  createCompany: (company: Omit<Company, 'id'>) => Promise<void>;
  updateCompany: (id: string | number, data: Partial<Company>) => Promise<void>;
  isDomainTaken: (domain: string) => boolean;
  isCompanyOwnerTaken: (owner: string, excludeId?: string) => boolean;
  isPhoneTaken: (phone: string) => boolean;
}

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

export const useCompanyContext = () => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error('useCompanyContext must be used within CompanyProvider');
  }
  return context;
};

export const CompanyProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [companies, setCompanies] = useState<Company[]>([]);

  const refreshCompanies = async () => {
    try {
      const response = await fetchCompanies();
      // Ensure we always store an array
      const list = Array.isArray(response)
        ? response
        : Array.isArray(response?.data)
          ? response.data
          : [];
      setCompanies(list);
    } catch (error) {
      console.error('Error fetching companies:', error);
      setCompanies([]); // fallback to empty array on error
    }
  };

  const getCompanyById = (id: string | number) => {
    return companies.find((c) => c.id.toString() === id.toString());
  };

  const createNewCompany = async (company: Omit<Company, 'id'>) => {
    await createCompany(company);
    await refreshCompanies();
  };

  const updateExistingCompany = async (
    id: string | number,
    data: Partial<Company>,
  ) => {
    await updateCompany(id, data);
    await refreshCompanies();
  };

  useEffect(() => {
    refreshCompanies();
  }, []);
  const isDomainTaken = (domain: string) => {
    return companies.some(
      (c) => c.domainName.toLowerCase() === domain.toLowerCase(),
    );
  };
  const isCompanyOwnerTaken = (owner: string, excludeId?: string) => {
    return companies.some(
      (c) =>
        c.companyOwner?.toLowerCase() === owner.toLowerCase() &&
        c.id !== excludeId,
    );
  };
  const isPhoneTaken = (phone: string) => {
    return companies.some((c) => c.phone_number === phone);
  };
  return (
    <CompanyContext.Provider
      value={{
        companies,
        getCompanyById,
        refreshCompanies,
        createCompany: createNewCompany,
        updateCompany: updateExistingCompany,
        isDomainTaken,
        isCompanyOwnerTaken,
        isPhoneTaken,
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
};
