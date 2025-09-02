import { Users } from 'lucide-react';
import { ConstantMetrics, DealStagesInFunnel } from '../types';
import { BsBriefcaseFill, BsCashStack } from 'react-icons/bs';

export const constantMetrics: ConstantMetrics[] = [
  {
    title: 'Total Leads',
    value: '',
    icon: Users,
    color: 'bg-[linear-gradient(to_bottom,_#a18cd1,_#ffffff00)]',
    iconColor: 'text-[#5b3cc4]',
  },
  {
    title: 'Active Deals',
    value: '',
    icon: BsBriefcaseFill,
    color: 'bg-[linear-gradient(to_bottom,_#99f6e4,_#ffffff00)]',
    iconColor: 'text-[#0d9488]',
  },
  {
    title: 'Closed Deals',
    value: '',
    icon: BsBriefcaseFill,
    color: 'bg-[linear-gradient(to_bottom,_#fbcfe8,_#ffffff00)]',
    iconColor: 'text-[#db2777]',
  },
  {
    title: 'Monthly Revenue',
    value: '',
    icon: BsCashStack,
    color: 'bg-[linear-gradient(to_bottom,_#fef9c3,_#ffffff00)]',
    iconColor: 'text-[#ca8a04]',
  },
];

export const funnelData: DealStagesInFunnel[] = [
  { stage: 'Contact', percentage: 0, color: 'bg-blue-500' },

  {
    stage: 'Qualified Lead',
    percentage: 0,
    color: 'bg-teal-500',
  },

  {
    stage: 'Proposal Sent',
    percentage: 0,
    color: 'bg-yellow-500',
  },

  {
    stage: 'Negotiation',
    percentage: 0,
    color: 'bg-purple-500',
  },

  { stage: 'Closed Won', percentage: 0, color: 'bg-green-500' },

  { stage: 'Closed Lost', percentage: 0, color: 'bg-red-500' },
];
