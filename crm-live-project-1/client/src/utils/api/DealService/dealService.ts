import { Attachment } from '../../../hooks/DealHook/useDealDetails';
import api from '../../../lib/interceptors/api';

export interface Deals {
  id?: string;
  deal_name: string;
  amount?: number;
  deal_stage: string;
  deal_owner?: string;
  ownerId?: number;
  priority?: string;
  createdAt?: string;
  close_date?: string;
  dealAttachments?: Attachment[];

  owners?: {
    id: number;
    name: string;
  };
}

// Get all deals
export const getAllDeals = async (): Promise<Deals[]> => {
  try {
    const response = await api.get<Deals[]>('deal');
    return response.data;
  } catch (error) {
    console.error('Error fetching deals:', error);
    throw error;
  }
};

// Create new deal
export const createDeal = async (newDeal: Deals): Promise<Deals> => {
  try {
    const response = await api.post<Deals>('deal', newDeal);
    return response.data;
  } catch (error) {
    console.error('Error creating deal:', error);
    throw error;
  }
};

// Get deal by ID
export const getDealById = async (Id: string): Promise<Deals> => {
  try {
    const response = await api.get<Deals>(`deal/${Id}`);

    console.log(response);

    return response.data;
  } catch (error) {
    console.error('Error fetching deal by ID:', error);
    throw error;
  }
};

// Edit a deal
export const editDeals = async (
  Id: string,
  editDeal: Deals,
): Promise<Deals> => {
  try {
    const response = await api.put<Deals>(`deal/${Id}`, editDeal);
    return response.data;
  } catch (error) {
    console.error('Error editing deal:', error);
    throw error;
  }
};

// Upload attachment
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

// Update deal stage
export const updateDealStage = async (dealId: string, stage: string) => {
  const response = await api.patch(`deal/${dealId}`, { deal_stage: stage });
  return response.data;
};
