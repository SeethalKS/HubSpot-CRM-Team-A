import { Ticket } from '../types';

export const getTicketFields = (ticket: Ticket) => [
  { label: 'Ticket Description', value: ticket.description },
  { label: 'Ticket Owner', value: ticket.owner?.name?.toString() || 'Unknown' },
  { label: 'Priority', value: ticket.priority },
  { label: 'Created Date', value: ticket.createdDate },
  { label: 'Source', value: ticket.source },
  // Add more fields as needed
];

export const ticketStatusOptions = [
  { value: 'New', label: 'New' },
  { value: 'Waiting on contact', label: 'Waiting on contact' },
  { value: 'Waiting on us', label: 'Waiting on us' },
  { value: 'Closed', label: 'Closed' },
];
