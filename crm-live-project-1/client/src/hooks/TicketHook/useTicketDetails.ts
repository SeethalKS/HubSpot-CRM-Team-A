// hooks/TicketHook/useTicketDetails.ts
import { useCallback, useEffect, useState } from 'react';
import {
  getTicketById,
  updateTicket,
} from '../../utils/api/Tickets/ticketService';
import { Ticket, TicketStatus } from '../../types';

export const useTicketDetails = (ticketId: string | undefined) => {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  console.log('ti', ticket);

  const fetchTicket = useCallback(async () => {
    if (!ticketId) return;

    setLoading(true);
    setError(null);

    try {
      const data = await getTicketById(ticketId);
      setTicket(data);
    } catch (err) {
      console.error('Failed to load ticket:', err);
      setError(err instanceof Error ? err.message : 'Failed to load ticket');
    } finally {
      setLoading(false);
    }
  }, [ticketId]);

  const handleUpdateStatus = useCallback(
    async (newStatus: TicketStatus) => {
      if (!ticketId || !ticket) return;

      try {
        const updatedTicket = await updateTicket(ticketId, {
          status: newStatus,
        });
        setTicket(updatedTicket);
        return updatedTicket;
      } catch (err) {
        console.error('Failed to update status:', err);
        throw err;
      }
    },
    [ticketId, ticket],
  );

  const handleUpdateTicket = useCallback(
    async (updatedData: Partial<Ticket>) => {
      if (!ticketId) return;

      try {
        const updatedTicket = await updateTicket(ticketId, updatedData);
        setTicket((prev) => (prev ? { ...prev, ...updatedTicket } : null));
        return updatedTicket;
      } catch (err) {
        console.error('Failed to update ticket:', err);
        throw err;
      }
    },
    [ticketId],
  );

  useEffect(() => {
    fetchTicket();
  }, [fetchTicket]);

  return {
    ticket,
    loading,
    error,
    refresh: fetchTicket,
    updateStatus: handleUpdateStatus,
    updateTicket: handleUpdateTicket,
  };
};
