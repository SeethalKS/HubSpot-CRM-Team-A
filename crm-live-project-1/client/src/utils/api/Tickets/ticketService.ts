import axios from 'axios';
import { Ticket } from '../../../types/index';
import api from '../../../lib/interceptors/api';

const handleError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    console.error('API Error:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || error.message);
  }
  console.error('Unexpected error:', error);
  throw new Error('An unexpected error occurred');
};

export const getTicketById = async (id: string): Promise<Ticket> => {
  try {
    const response = await api.get<Ticket>(`/tickets/${id}`);
    return response.data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};

export const fetchTickets = async (): Promise<Ticket[]> => {
  try {
    const response = await api.get<Ticket[]>('/tickets');
    return response.data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};

export const createTicket = async (
  ticket: Omit<Ticket, 'id'>,
): Promise<Ticket> => {
  try {
    const response = await api.post<Ticket>(`/tickets`, ticket);
    return response.data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};

export const updateTicket = async (
  id: string,
  updatedTicket: Partial<Ticket>,
): Promise<Ticket> => {
  try {
    const response = await api.put<Ticket>(`/tickets/${id}`, updatedTicket);
    return response.data;
  } catch (error) {
    handleError(error);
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

  return Array.isArray(response.data) ? response.data[0] : response.data;
};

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

export const updateTicketStage = async (ticketId: string, stage: string) => {
  try {
    const response = await api.patch(`/tickets/${ticketId}/status`, {
      status: stage,
    });

    return response.data;
  } catch (error) {
    console.error('Error updating ticket status:', error);
    throw error;
  }
};
