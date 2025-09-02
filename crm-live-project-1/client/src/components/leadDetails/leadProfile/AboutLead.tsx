import { SingleLead } from '../../../types/leads';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SquarePen } from 'lucide-react';
import Offcanvas from '../../Shared/Offcanvas/Offcanvas';
import EditLead from './EditLead';
import { useLeads } from '../../../hooks/useLeads';
import { formatDateTimeDisplay } from '../../../utils/helper/dateUtils.ts';
interface AboutLeadProps {
  lead: SingleLead | null;
}
const AboutLead: React.FC<AboutLeadProps> = ({ lead }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const { refreshLeads } = useLeads();
  console.log('lead in AboutLead', lead);
  const toggleContent = () => setIsVisible((prev) => !prev);
  const closeOffcanvas = async () => {
    setIsOpen(false);
    await refreshLeads(); // ✅ refresh via context
  };
  const handleEdit = () => {
    if (lead?.source == 'lead' && lead?.id) {
      setIsOpen(true);
    }
  };
  return (
    <>
      <div className="flex flex-col gap-4 pt-2 pb-6 px-4 sm:px-6 md:px-5 max-w-md">
        <div className="flex flex-row justify-between items-center">
          <div className="flex items-center">
            <div className="pt-3 pr-2 ">
              <button
                onClick={toggleContent}
                className="text-2xl focus:outline-none"
                aria-label="Toggle Content"
              >
                <ChevronDown className="w-4 h-4 text-blue-600" />
              </button>
            </div>
            <span className="text-base sm:text-lg font-bold">
              About this lead
            </span>
          </div>
          <button onClick={handleEdit}>
            <SquarePen className="text-blue-600 w-5 h-5" />
          </button>
        </div>

        {isVisible && lead && (
          <div className="flex flex-col gap-4 pl-1">
            <InfoRow label="Email" value={lead.email} />
            <InfoRow label="First Name" value={lead.firstName} />
            <InfoRow label="Last Name" value={lead.lastName} />
            <InfoRow label="Phone Number" value={lead.phone} />
            <InfoRow label="Lead Status" value={lead.leadStatus} />
            <InfoRow label="Job Title" value={lead.jobTitle} />
            <InfoRow label="Contact Owner" value={lead.contactOwner?.name} />
            <InfoRow
              label="Created Date"
              value={formatDateTimeDisplay(lead.createdAt)}
            />
          </div>
        )}

        <Offcanvas isOpen={isOpen} onClose={closeOffcanvas} title="Edit Lead">
          <EditLead lead={lead} onClose={closeOffcanvas} />
        </Offcanvas>
      </div>
    </>
  );
};
const InfoRow: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <div className="flex flex-col gap-1">
    <span className="text-sm text-gray-600">{label}</span>
    <span className="text-sm font-semibold break-words">{value}</span>
  </div>
);

export default AboutLead;
