import LeadHeader from '../../components/Leads/LeadHeader';
import LeadsTable from '../../components/Leads/LeadsTable';
import { useLeads } from '../../hooks/useLeads';

const Leads: React.FC = () => {
  const { leads, loading } = useLeads();
  console.log('leads from context', leads);
  return (
    <div className="p-8 bg-gray-100 min-h-screen h-full overflow-y-auto scrollbar-hidden ">
      <LeadHeader />
      {loading ? (
        <p className="text-center mt-4 text-gray-500">Loading leads...</p>
      ) : (
        <LeadsTable leads={leads} />
      )}
    </div>
  );
};

export default Leads;
