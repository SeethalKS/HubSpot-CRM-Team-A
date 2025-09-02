import { Attachment } from '../hooks/DealHook/useDealDetails';

export interface SingleLead {
  id?: string;
  source?: leadSource;
  firstName: string;
  lastName: string;
  email?: string;
  phone: string;
  contactOwner?: {
    id: number;
    name: string;
  };
  jobTitle?: string;
  leadStatus?: string;
  createdAt: string;
  updatedAt?: string;
  leadAttachments?: Attachment[];
}
export type leadSource = 'lead' | 'company';
export interface CreateLeadBody {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  ownerId: number; // ✅ Required for creation
  jobTitle?: string;
  leadStatus?: string;
}
export interface LeadResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  ownerId: number;
  jobTitle?: string;
  leadStatus?: string;
  createdAt: string;
  updatedAt: string;
}
