import React, { useState } from 'react';
import Offcanvas from '../Shared/Offcanvas/Offcanvas';
import CreateLead from './CreateLead';
import Button from '../Shared/button/Button';
import { useLeads } from '../../hooks/useLeads';
const LeadHeader: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { refreshLeads } = useLeads();

  const openOffcanvas = () => setIsOpen(true);
  const closeOffcanvas = async () => {
    setIsOpen(false);
    await refreshLeads(); // ✅ refresh via context
  };

  return (
    <div className="bg-white p-4 rounded-t-md border-b flex flex-wrap items-center justify-between gap-4 mt-2">
      <h1 className="text-xl font-semibold  text-center mb-4">Leads</h1>

      <div className="flex flex-wrap items-center justify-between">
        <Button
          variant="whitebg"
          className="text-indigo-600 border-indigo-600 w-[120px] mx-[10px]"
          size="sm"
        >
          Import
        </Button>
        <Button
          variant="indigobg"
          className="w-[120px]"
          size="sm"
          onClick={openOffcanvas}
        >
          Create
        </Button>

        <Offcanvas
          isOpen={isOpen}
          onClose={closeOffcanvas}
          title="Create New Lead"
        >
          <CreateLead onClose={closeOffcanvas} />
        </Offcanvas>
      </div>
    </div>
  );
};

export default LeadHeader;
