import { LucideIcon } from 'lucide-react';
import { IconType } from 'react-icons';

export type FunnelStage = {
  stage: string;
  count: number;
  percentage: number;
  color: string;
};

export interface ConstantMetrics {
  title: string;
  value: number | string;
  icon: LucideIcon | IconType;
  color: string;
  iconColor: string;
}

export interface DealStagesInFunnel {
  stage: string;
  percentage: number;
  color: string;
}
export type TicketStatus =
  | 'New'
  | 'Waiting on contact'
  | 'Waiting on us'
  | 'Closed';
export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type TicketSource = 'Chat' | 'Email' | 'Phone';

export interface Ticket {
  id: string;
  name: string;
  status: TicketStatus;
  priority: TicketPriority;
  source: TicketSource;
  ownerId?: number;
  owner?: {
    id: number;
    name: string;
  };
  ticket_owner?: string;
  description: string;
  createdDate?: string;
  attachments?: Attachment[];
}

export interface TicketDataRow {
  id: string;
  name: string;
  status: TicketStatus;
  priority: TicketPriority;
  source: TicketSource;
  owner?: {
    id: number;
    name: string;
  };
  createdDate: string;
  ticket_owner?: string;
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
