import api from '../../lib/interceptors/api';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface Summary {
  title: string;
  value: number | string;
}
export const getSummary = async (): Promise<Summary[]> => {
  try {
    await delay(2000);
    const response = await api.get<Summary[]>('dashboard/summary');
    return response.data;
  } catch (error) {
    console.error('Error fetching getSummary data:', error);
    throw error;
  }
};

export interface StageConversion {
  stage: string;
  percentage: number;
}

export const getFunnelData = async (): Promise<StageConversion[]> => {
  try {
    await delay(2000);
    const response = await api.get<StageConversion[]>('dashboard/insights');
    return response.data;
  } catch (error) {
    console.error('Error fetching funnel data:', error);
    throw error;
  }
};

interface SalesData {
  period: string; // Month name, week label, or year
  sales: number; // Actual sales value
  goal: number; // Target sales value
}

export const monthlySalesData = async (): Promise<SalesData[]> => {
  try {
    await delay(2000);
    const response = await api.get<SalesData[]>(
      'dashboard/sales/charts/monthly',
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching monthlySalesData data:', error);
    throw error;
  }
};

export const weeklySalesData = async (): Promise<SalesData[]> => {
  try {
    await delay(2000);
    const response = await api.get<SalesData[]>(
      'dashboard/sales/charts/weekly',
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching weeklySalesData data:', error);
    throw error;
  }
};

export const yearlySalesData = async (): Promise<SalesData[]> => {
  try {
    await delay(2000);
    const response = await api.get<SalesData[]>(
      'dashboard/sales/charts/yearly',
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching yearlySalesData data:', error);
    throw error;
  }
};

export interface TeamMember {
  name: string;
  activeDeals: number;
  closedDeals: number;
  revenue: number;
  change: number;
  changeType: 'positive' | 'negative';
}

export const teamPerformance = async (): Promise<TeamMember[]> => {
  try {
    await delay(2000);
    const response = await api.get<TeamMember[]>('dashboard/team/performance');
    return response.data;
  } catch (error) {
    console.error('Error fetching team performance data:', error);
    throw error;
  }
};
