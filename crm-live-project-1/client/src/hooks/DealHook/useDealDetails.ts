// hooks/useDealDetails.ts

import { useCallback, useEffect, useState } from 'react';
import { Deals, getDealById } from '../../utils/api/DealService/dealService'; // Adjust the path
export interface Attachment {
  id: number;
  filename: string;
  original_name: string;
  path: string;
  mime_type: string;
  module_id: string;
  createdAt: string;
  updatedAt: string;
  url?: string;
}

export const useDealDetails = (dealId: string) => {
  const [deal, setDeal] = useState<Deals | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDeal = useCallback(async () => {
    if (!dealId) return;
    setLoading(true);
    try {
      const data = await getDealById(dealId);
      setDeal(data);
    } catch (err) {
      console.error(err);
      setError('Failed to load deal details.');
    } finally {
      setLoading(false);
    }
  }, [dealId]);

  useEffect(() => {
    fetchDeal();
  }, [fetchDeal]);

  return {
    deal,
    loading,
    error,
    refresh: fetchDeal,
  };
};
