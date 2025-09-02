import React, { useState } from 'react';
import Button from '../../components/Shared/button/Button';
import Table from '../../components/Shared/Table/Table';
import DropDown from '../../components/Shared/DropDown/DropDown';
import DateDropDown from '../../components/Shared/DropDown/DateDropDown';
import SearchInputs from '../../components/Shared/SearchInput/SearchInputs';
import { updateTicket } from '../../utils/api/Tickets/ticketService';
import Pagination from '../../components/Shared/Pagination/Pagination';
import { Column } from '../../components/Shared/Table/Table';
import { useNavigate } from 'react-router-dom';
import CreateTicketModal from '../../components/TicketFOrms/CreateTicketModal';
import EditTicketModal from '../../components/TicketFOrms/EditTicketModal';
import {
  TicketPriority,
  TicketSource,
  TicketStatus,
  Ticket,
} from '../../types';
import { useTickets } from '../../hooks/TicketHook/useTickets';
import Offcanvas from '../../components/Shared/Offcanvas/Offcanvas';

export type TicketDataRow = Ticket;

const TicketColumns: Column<TicketDataRow>[] = [
  { label: 'Ticket Name', accessor: 'name' },
  { label: 'Ticket Status', accessor: 'status' },
  { label: 'Priority', accessor: 'priority' },
  { label: 'Source', accessor: 'source' },
  { label: 'Ticket Owner', accessor: 'ticket_owner' },
  { label: 'Created Date', accessor: 'createdDate' },
];

export const Tickets = () => {
  const {
    ticketData,
    setTicketData,
    ownerOptions,
    totalPages,
    paginatedTickets,
    statusOptions,
    priorityOptions,
    sourceOptions,
    filters,
    setFilters,
  } = useTickets();

  const [isCreateTicket, setCreateTicket] = useState(false);
  const [isEditTicket, setEditTicket] = useState(false);
  const [currentEditingTicket, setCurrentEditingTicket] =
    useState<Ticket | null>(null);

  const tableData: TicketDataRow[] = paginatedTickets.map((ticket) => ({
    ...ticket,
    ticket_owner: ticket.owner?.name || 'N/A',
    createdDate: ticket.createdDate || '',
  }));

  const closeDrawer = () => {
    setCreateTicket(false);
    setEditTicket(false);
    setCurrentEditingTicket(null);
  };

  const navigate = useNavigate();

  const handleDetails = (row: TicketDataRow) => {
    navigate(`/tickets/${row.id}`);
  };

  const handleEdit = (row: TicketDataRow) => {
    const originalTicket = ticketData.find((t) => t.id === row.id);
    if (originalTicket) {
      setCurrentEditingTicket(originalTicket);
      setEditTicket(true);
    }
  };

  const handleUpdateTicket = async (updatedTicket: Ticket) => {
    try {
      await updateTicket(updatedTicket.id, updatedTicket);
      setTicketData((prev) =>
        prev.map((ticket) =>
          ticket.id === updatedTicket.id ? updatedTicket : ticket,
        ),
      );
      setEditTicket(false);
      setCurrentEditingTicket(null);
    } catch (error) {
      console.error('Error updating ticket:', error);
    }
  };

  return (
    <div className="tickets p-8 ">
      <div className="top-section py-2">
        <div className="tickets-top-section">
          <div className="flex justify-between bg-white items-center content-center p-4 border-b border-gray-200 rounded-t-lg">
            <h3 className="text-xl font-semibold mb-4 text-center">Tickets</h3>
            <div className="flex">
              <Button
                variant="whitebg"
                className="text-indigo-600 border-indigo-600 w-[120px] mx-[10px]"
                size="sm"
              >
                Import
              </Button>
              <Button
                onClick={() => setCreateTicket(true)}
                size="sm"
                className="w-[120px]"
              >
                Create
              </Button>
            </div>
          </div>
        </div>

        <div className="tickets-top-section bg-white p-1 mb-1">
          <div className="flex items-center justify-between px-8">
            <div className="flex-1">
              <SearchInputs
                value={filters.search}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, search: e.target.value }))
                }
                placeholder="Search by name, owner..."
                icon
              />
            </div>
            <div>
              <Pagination
                currentPage={filters.page}
                totalPages={totalPages}
                onPageChange={(page) =>
                  setFilters((prev) => ({ ...prev, page }))
                }
              />
            </div>
          </div>
        </div>

        <div className="second-section bg-white rounded">
          <div className="flex gap-4 flex-wrap p-4">
            <DropDown
              id="ticket-owner"
              label="Ticket Owner"
              value={filters.ticket_owner || ''}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  ticket_owner: e.target.value,
                }))
              }
              options={ownerOptions}
              className="w-[150px]"
            />
            <DropDown
              id="ticket-status"
              label="Ticket Status"
              value={filters.status || ''}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  status: e.target.value as TicketStatus,
                }))
              }
              options={statusOptions}
              className="w-[180px]"
            />
            <DropDown
              id="ticket-priority"
              label="Priority"
              value={filters.priority || ''}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  priority: e.target.value as TicketPriority,
                }))
              }
              options={priorityOptions}
              className="w-[150px]"
            />
            <DropDown
              id="ticket-source"
              label="Source"
              value={filters.source || ''}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  source: e.target.value as TicketSource,
                }))
              }
              options={sourceOptions}
              className="w-[150px]"
            />
            <DateDropDown
              id="created-date"
              value={filters.createdDate}
              onChange={(date) =>
                setFilters((prev) => ({ ...prev, createdDate: date }))
              }
              placeholder="Created Date"
            />
          </div>

          <div className="max-h-[500px] overflow-y-auto scrollbar-hidden smooth-scroll">
            <Table
              columns={TicketColumns}
              data={tableData}
              onEdit={handleEdit}
              onDetails={handleDetails}
            />
          </div>
        </div>
      </div>

      <CreateTicketModal
        isOpen={isCreateTicket}
        onClose={closeDrawer}
        onCreateTicketAdded={(ticket) =>
          setTicketData((prev) => [ticket, ...prev])
        }
      />

      <Offcanvas
        isOpen={isEditTicket}
        onClose={closeDrawer}
        title="Edit Ticket"
      >
        {currentEditingTicket && (
          <EditTicketModal
            isOpen={isEditTicket}
            ticket={currentEditingTicket}
            onSave={handleUpdateTicket}
            onClose={closeDrawer}
          />
        )}
      </Offcanvas>
    </div>
  );
};

export default Tickets;
