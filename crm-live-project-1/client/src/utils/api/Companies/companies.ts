import { ModuleType } from '../../../types/types';
import { Company } from '../../../types/company';
import api from '../../../lib/interceptors/api';

export const createCompany = async (
  data: Partial<Company>,
): Promise<Company> => {
  try {
    const response = await api.post('/companies', data);
    return response.data;
  } catch (error) {
    console.error('Company creation error:', error);
    throw error;
  }
};

export const fetchCompanies = async (
  moduleType?: ModuleType,
  moduleId?: string,
): Promise<Company[]> => {
  try {
    const response = await api.get('/companies', {
      params: moduleType && moduleId ? { moduleType, moduleId } : {},
    });
    return response.data;
  } catch (error) {
    console.error('Companies fetching error:', error);
    throw error;
  }
};

export const updateCompany = async (
  id: string | number,
  updatedCompany: Partial<Company>,
): Promise<Company> => {
  try {
    const response = await api.put(`/companies/${id}`, updatedCompany);
    return response.data;
  } catch (error) {
    console.error(`Company update error (ID: ${id}):`, error);
    throw error;
  }
};

export const getCompanyById = async (companyId: number): Promise<Company> => {
  try {
    const response = await api.get<Company>(
      `/companies/${companyId}?_embed=attachments`,
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching company by ID:', error);
    throw error;
  }
};

//Upload attachment
export const uploadAttachment = async (Id: string, file: File) => {
  const formData = new FormData();
  formData.append('files', file);
  formData.append('moduleId', Id);

  const response = await api.post(`${Id}/attachments`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  // API gives [ { … } ] → unwrap to just { … }
  return Array.isArray(response.data) ? response.data[0] : response.data;
};

// Delete attachment
export const deleteAttachment = async (
  moduleId: string,
  attachmentId: number,
): Promise<void> => {
  try {
    console.log('moduleid', moduleId, 'attachmentid --', attachmentId);

    await api.delete(`${moduleId}/attachments/${attachmentId}`);
  } catch (error) {
    console.error('Error deleting attachment:', error);
    throw error;
  }
};
