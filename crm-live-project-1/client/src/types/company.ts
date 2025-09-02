//import { Attachment } from '../hooks/DealHook/useDealDetails';

export interface Company {
  id: string;
  domainName: string;
  companyName: string;
  industryType: string;
  sectorType: string;
  phone_number: string;
  companyOwner: string;
  city: string;
  country: string;
  noOfEmployees: string;
  annual_revenue: string;
  createdAt: string;
  leadStatus: string;
  companiesAttachments?: Attachment[]; // ✅ include this
}
export interface Attachment {
  id: number;
  filename: string;
  original_name: string;
  path: string;
  mime_type: string;
  module_id: string;
  createdAt: string;
  updatedAt: string;
}
