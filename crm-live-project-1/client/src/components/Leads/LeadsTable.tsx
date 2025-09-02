import React, { useState, useEffect } from 'react';
import Pagination from '../Shared/Pagination/Pagination';
import DateDropDown from '../Shared/DropDown/DateDropDown';
import DropDown from '../Shared/DropDown/DropDown';
import Table from '../Shared/Table/Table';
import SearchInputs from '../Shared/SearchInput/SearchInputs';
import StatusBadge from '../Shared/statusbadge/StatusBadge';
import { useNavigate } from 'react-router-dom';
import Offcanvas from '../Shared/Offcanvas/Offcanvas';
import EditLead from '../leadDetails/leadProfile/EditLead';
import { SingleLead } from '../../types/leads';
import { useLeads } from '../../hooks/useLeads';
import { leadStatusOptions, qualifiedLead } from '../../constant/leads';
import { useMemo } from 'react';
import { formatDateWithTimezone } from '../../hooks/useFormattedDates';
type Column<T> = {
  label: string;
  accessor: keyof T;
  getClassName?: (value: T[keyof T], row: T) => string;
  getCellContent?: (value: T[keyof T], row: T) => React.ReactNode;
};

const columns: Column<SingleLead>[] = [
  {
    accessor: 'firstName',
    label: 'NAME',
    getCellContent: (_, row) => (
      <span className="text-gray-700">{`${row.firstName} ${row.lastName}`}</span>
    ),
  },
  { accessor: 'email', label: 'EMAIL' },
  { accessor: 'phone', label: 'PHONE NUMBER' },
  {
    accessor: 'createdAt',
    label: 'CREATED DATE',
    getCellContent: (value) =>
      typeof value === 'string' || value instanceof Date ? (
        <span className="text-gray-700">
          {formatDateWithTimezone(new Date(value))}
        </span>
      ) : (
        ''
      ),
  },

  {
    accessor: 'leadStatus',
    label: 'LEAD STATUS',
    getCellContent: (value) => <StatusBadge status={String(value)} />,
  },
];
interface LeadsTableProps {
  leads: SingleLead[];
}

const LeadsTable: React.FC<LeadsTableProps> = ({ leads }) => {
  // const LeadsTable = () => {
  // const { leads, loading } = useLeads();
  console.log('leads', leads);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [leadStatus, setLeadStatus] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [leadDetails, setLeadDetails] = useState<SingleLead | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();
  const pageSize = 8;

  const { refreshLeads } = useLeads();

  const closeOffcanvas = async () => {
    setIsOpen(false);
    await refreshLeads(); // ✅ refresh via context
  };

  const handleEdit = (lead: SingleLead) => {
    if (lead.source === 'lead') setIsOpen(true);
    setLeadDetails(lead);
  };

  const handleDetails = (lead: SingleLead) => {
    if (lead.id && lead.source) {
      navigate(`/leadDetails/${lead.source}/${lead.id}`);
    }
    console.log('leadDetails', lead);
  };
  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const isQualified = lead.leadStatus === qualifiedLead;

      const matchesStatus =
        !leadStatus ||
        lead.leadStatus.toLowerCase() === leadStatus.toLowerCase();

      const matchesDate =
        !selectedDate ||
        new Date(lead.createdAt).toDateString() === selectedDate.toDateString();

      const matchesSearch =
        !searchValue ||
        lead.firstName.toLowerCase().includes(searchValue.toLowerCase()) ||
        lead.lastName.toLowerCase().includes(searchValue.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchValue.toLowerCase()) ||
        lead.phone.includes(searchValue);

      return !isQualified && matchesStatus && matchesDate && matchesSearch;
    });
  }, [leads, leadStatus, selectedDate, searchValue]);
  const paginatedLeads = useMemo(() => {
    return filteredLeads.slice(
      (currentPage - 1) * pageSize,
      currentPage * pageSize,
    );
  }, [filteredLeads, currentPage]);

  const totalPages = Math.ceil(filteredLeads.length / pageSize);
  useEffect(() => {
    setCurrentPage(1);
  }, [leadStatus, selectedDate, searchValue]);

  // if (loading) {
  //   return <div className="py-8 text-center text-gray-500">Loading leads…</div>;
  // }

  return (
    <div>
      {/* Top Bar */}
      <div className="bg-white p-1 flex flex-wrap items-center px-9 justify-between gap-4 h-full overflow-y-auto scrollbar-hidden mb-1">
        <SearchInputs
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Name, Phone Number, Email"
          icon="🔎"
        />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(page)}
        />
      </div>

      {/* Filters */}
      <div className="bg-white pt-1 rounded-t-md ">
        <div className="flex flex-wrap md:flex-nowrap gap-4 my-1 mx-3">
          <div className="w-full md:w-1/3 min-w-[200px] p-2 space-y-2">
            <DropDown
              id="lead-status"
              label="Lead Status"
              value={leadStatus}
              onChange={(e) => setLeadStatus(e.target.value)}
              options={leadStatusOptions}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>
          <div className="w-full md:flex-1 min-w-[250px] p-2 space-y-2">
            <DateDropDown
              id="CreatedDate"
              value={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              className="w-full border p-2 rounded"
              placeholder="Created Date"
            />
          </div>
        </div>

        {/* Table */}
        <div className="pt-1">
          <Table<SingleLead>
            columns={columns}
            data={paginatedLeads}
            onEdit={handleEdit}
            onDetails={handleDetails}
            showCheckbox={true}
          />
        </div>
      </div>

      {/* Offcanvas for Editing */}
      <Offcanvas isOpen={isOpen} onClose={closeOffcanvas} title="Edit Lead">
        <EditLead lead={leadDetails} onClose={closeOffcanvas} />
      </Offcanvas>
    </div>
  );
};

export default LeadsTable;
