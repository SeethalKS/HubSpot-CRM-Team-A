import api from '../../../lib/interceptors/api';
import {
  CreateLeadBody,
  LeadResponse,
  SingleLead,
  leadSource,
} from '../../../types/leads';

export const createLeadData = async (payload: CreateLeadBody) => {
  try {
    const response = await api.post('/lead', payload); // ✅ no id sent
    return response.data;
  } catch (error) {
    console.error('Error creating lead:', error);
    throw error;
  }
};

// export const fetchLeads = async (): Promise<SingleLead[]> => {
//   try {
//     const response = await api.get('/lead');
//     return response.data;
//   } catch (error) {
//     console.error('Leads fetching error:', error);
//     throw error;
//   }
// };

export const fetchLeads = async (): Promise<SingleLead[]> => {
  try {
    const response = await api.get<SingleLead[]>('/lead');
    return response.data;
  } catch (error) {
    console.error('Error fetching leads:', error);
    throw error;
  }
};

export const fetchLeadById = async (
  id: string,
  source: leadSource,
): Promise<SingleLead> => {
  try {
    const response = await api.get(`/lead/${source}/${id}`, {
      params: { _embed: 'attachments' },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching lead ${id} from source ${source}:`, error);
    throw error;
  }
};

export const updateLeadData = async (
  id: string,
  lead: Partial<CreateLeadBody>,
): Promise<LeadResponse> => {
  const response = await api.put<LeadResponse>(`/lead/${id}`, lead);
  return response.data;
};

export const isLeadContactTaken = async (
  email: string,
  phone: string,
): Promise<{ emailTaken: boolean; phoneTaken: boolean }> => {
  try {
    const response = await api.get<SingleLead[]>('/lead');
    const leads = response.data;

    const emailTaken = leads.some((lead) => lead.email === email);
    const phoneTaken = leads.some((lead) => lead.phone === phone);

    return { emailTaken, phoneTaken };
  } catch (error) {
    console.error('Error checking lead contact availability:', error);
    throw error;
  }
};

export const uploadAttachment = async (Id: string, file: File) => {
  const formData = new FormData();
  formData.append('files', file);
  formData.append('moduleId', Id);

  const response = await api.post(`${Id}/attachments`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  return response.data;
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
export const updateQualifiedStatus = async (
  source: leadSource,
  id: string,
): Promise<void> => {
  if (!['lead', 'company'].includes(source)) {
    throw new Error(`Invalid source: ${source}`);
  }

  await api.patch(`/lead/${source}/${id}`, {
    leadStatus: 'qualifiedLead',
  });
};
