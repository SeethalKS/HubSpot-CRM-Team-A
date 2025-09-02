import { useEffect, useMemo, useState } from 'react';
import { fetchTickets } from '../../utils/api/Tickets/ticketService';
import {
  Ticket,
  TicketStatus,
  TicketPriority,
  TicketSource,
} from '../../types/index';

export const useTickets = () => {
  const [ticketData, setTicketData] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Updated filter types to include 'All'
  const [filters, setFilters] = useState({
    ticket_owner: '' as string | 'All',
    status: '' as TicketStatus | 'All' | '',
    priority: '' as TicketPriority | 'All' | '',
    source: '' as TicketSource | 'All' | '',
    createdDate: null as Date | null,
    search: '',
    page: 1,
    pageSize: 8,
  });

  const fetchTicketsData = async () => {
    setLoading(true);
    try {
      const data = await fetchTickets();

      const mappedData = data.map((ticket) => ({
        ...ticket,
        ticket_owner: ticket.owner?.name || 'unknown',
      }));

      setTicketData(mappedData);
    } catch (error) {
      console.error('Error fetching tickets:', error);
      setError('Failed to fetch tickets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTicketsData();
  }, []);

  // Filtered tickets with "All" support
  const filteredTickets = useMemo(() => {
    return ticketData
      .filter((ticket) => {
        const { ticket_owner, status, priority, source, createdDate, search } =
          filters;

        const matchesSearch =
          !search ||
          ticket.name.toLowerCase().includes(search.toLowerCase()) ||
          ticket.description.toLowerCase().includes(search.toLowerCase());

        const matchesOwner =
          !ticket_owner || ticket_owner === 'All'
            ? true
            : ticket.ticket_owner
                ?.toLowerCase()
                .includes(ticket_owner.toLowerCase());

        const matchesStatus =
          !status || status === 'All' ? true : ticket.status === status;

        const matchesPriority =
          !priority || priority === 'All' ? true : ticket.priority === priority;

        const matchesSource =
          !source || source === 'All' ? true : ticket.source === source;

        const matchesCreatedDate =
          !createdDate ||
          new Date(ticket.createdDate || '').toDateString() ===
            createdDate.toDateString();

        return (
          matchesSearch &&
          matchesOwner &&
          matchesStatus &&
          matchesPriority &&
          matchesSource &&
          matchesCreatedDate
        );
      })
      .sort((a, b) => {
        const dateA = new Date(a.createdDate || '').getTime();
        const dateB = new Date(b.createdDate || '').getTime();
        return dateB - dateA; // Sort by descending order
      });
  }, [ticketData, filters]);

  const totalPages = Math.ceil(filteredTickets.length / filters.pageSize);

  const paginatedTickets = useMemo(() => {
    const start = (filters.page - 1) * filters.pageSize;
    const end = filters.page * filters.pageSize;
    return filteredTickets.slice(start, end);
  }, [filteredTickets, filters]);

  // Dropdown options with "All"
  const ownerOptions = useMemo(() => {
    const owners = Array.from(new Set(ticketData.map((t) => t.owner?.name)));
    return [
      { label: 'All', value: 'All' },
      ...owners.map((o) => ({ label: o, value: o })),
    ];
  }, [ticketData]);

  const statusOptions = useMemo(() => {
    const statuses: TicketStatus[] = [
      'New',
      'Waiting on contact',
      'Waiting on us',
      'Closed',
    ];
    return [
      { label: 'All', value: 'All' },
      ...statuses.map((s) => ({ label: s, value: s })),
    ];
  }, []);

  const priorityOptions = useMemo(() => {
    const priorities: TicketPriority[] = ['Low', 'Medium', 'High', 'Critical'];
    return [
      { label: 'All', value: 'All' },
      ...priorities.map((p) => ({ label: p, value: p })),
    ];
  }, []);

  const sourceOptions = useMemo(() => {
    const sources: TicketSource[] = ['Chat', 'Email', 'Phone'];
    return [
      { label: 'All', value: 'All' },
      ...sources.map((s) => ({ label: s, value: s })),
    ];
  }, []);

  return {
    ticketData,
    filteredTickets,
    paginatedTickets,
    totalPages,
    loading,
    error,
    filters,
    setFilters,
    setTicketData,
    ownerOptions,
    statusOptions,
    priorityOptions,
    sourceOptions,
    refresh: fetchTicketsData,
  };
};
