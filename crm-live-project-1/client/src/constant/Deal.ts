import { Column } from '../components/Shared/Table/Table';
import { Deals } from '../utils/api/DealService/dealService';
import { formatDateTimeDisplay } from '../utils/helper/dateUtils.ts';

export const dealStageOptions = [
  { value: '', label: 'Choose' },
  { value: 'Negotiation', label: 'Negotiation' },
  { value: 'Proposal Sent', label: 'Proposal Sent' },
  { value: 'Closed Won', label: 'Closed Won' },
  { value: 'Closed Lost', label: 'Closed Lost' },
];

export const priorityOptions = [
  { value: '', label: 'Choose' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];
export const DealColumns: Column<Deals>[] = [
  { label: 'Deal Name', accessor: 'deal_name' },
  { label: 'Deal Stage', accessor: 'deal_stage' },
  {
    label: 'Close Date',
    accessor: 'close_date',
    getCellContent: (value) => formatDateTimeDisplay(value as string, 'short'),
  },
  { label: 'Deal Owner', accessor: 'deal_owner' },
  { label: 'Amount', accessor: 'amount' },
];
export const getDealFields = (deal: Deals) => [
  { label: 'Deal Name', value: deal.deal_name },
  { label: 'Amount', value: deal.amount },
  { label: 'Stage', value: deal.deal_stage },
  { label: 'Priority', value: deal.priority },
  { label: 'Owner', value: deal.owners?.name },
  {
    label: 'Close Date',
    value: deal.close_date
      ? new Date(deal.close_date).toLocaleDateString()
      : null,
  },
];
