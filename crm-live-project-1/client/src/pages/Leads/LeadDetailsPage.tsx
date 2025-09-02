import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { StickyNote, Mail, Phone, BookCheck, CalendarFold } from 'lucide-react';
import Header from '../../components/Shared/Details/Header';
import ActionButtons from '../../components/Shared/Details/ActionButtons';
import SidebarInfo from '../../components/Shared/Details/SidebarInfo';
import SearchInputs from '../../components/Shared/SearchInput/SearchInputs';
import { ActivityContainer } from '../../components/Activities/ActivityContainer';
import { Attachment } from '../../hooks/DealHook/useDealDetails';
import { CreateEmailModal } from '../../components/modals/CreateEmailModal';
import { CreateNotePanel } from '../../components/modals/CreateNotePanel';
import { LogCallPanel } from '../../components/modals/LogCallPanel';
import { CreateTaskPanel } from '../../components/modals/CreateTaskPanel';
import { CreateMeetingPanel } from '../../components/modals/CreateMeetingPanel';
import CopyButton from '../../components/LeadReusableComponents/copybutton/CopyButton';
import Offcanvas from '../../components/Shared/Offcanvas/Offcanvas';
import CreateDealForm from '../../components/DaelForms/CreateDealform';
import { ModuleType } from '../../types/types';
import {
  deleteAttachment,
  updateQualifiedStatus,
} from '../../utils/api/leads/leadsActivities';

import { useLeads } from '../../hooks/useLeads';
import { useActivities } from '../../hooks/useActivities';
import { leadSource, SingleLead } from '../../types/leads';
import AboutLead from '../../components/leadDetails/leadProfile/AboutLead';
import Button from '../../components/Shared/button/Button';
import { Deals } from '../../utils/api/DealService/dealService';

function LeadDetailsPage() {
  const { id, source } = useParams();
  if (source === 'lead') var activityModuleType = 'lead';
  else activityModuleType = 'company';
  console.log('activitymoduletype', activityModuleType);
  console.log('id, source', id, source);
  const navigate = useNavigate();
  const { fetchLeadById, loading, refreshLeads } = useLeads();
  const [isCreateDeal, setCreateDeal] = useState(false);
  const [lead, setLead] = useState<SingleLead | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');
  const [dealData, setDealData] = useState<Deals[]>([]);
  const [attachments, setAttachments] = useState<
    { id: number; filename: string; url?: string; uploadedAt?: string }[]
  >([]);
  const closeCreateDeal = () => {
    setCreateDeal(false);
  };
  const {
    noteValue,
    setNoteValue,
    emailFields,
    setEmailFields,
    callFields,
    setCallFields,
    taskFields,
    setTaskFields,
    meetingFields,
    setMeetingFields,
    handleCreateNote,
    handleCreateEmail,
    handleLogCall,
    handleCreateTask,
    handleCreateMeeting,
    showCreateNote,
    setShowCreateNote,
    showCreateEmail,
    setShowCreateEmail,
    showLogCall,
    setShowLogCall,
    showCreateTask,
    setShowCreateTask,
    showCreateMeeting,
    setShowCreateMeeting,
    taskError,
    CallError,
    MeetingError,
  } = useActivities('lead' as ModuleType, String(id));
  const [status, setStatus] = useState<
    'idle' | 'success' | 'error' | 'submitting'
  >('idle');
  useEffect(() => {
    const loadLead = async () => {
      try {
        const fetchedLead = await fetchLeadById(
          String(id),
          source as leadSource,
        );
        if (!fetchedLead) return;

        console.log('lead', fetchedLead);

        const mappedLead: SingleLead = {
          ...(fetchedLead as SingleLead),
          // contactOwner is already part of SingleLead, no remapping needed
        };

        setLead(mappedLead);

        if (
          'leadAttachments' in fetchedLead &&
          Array.isArray(fetchedLead.leadAttachments)
        ) {
          const mapped = fetchedLead.leadAttachments.map((a: Attachment) => ({
            id: a.id,
            filename: a.original_name || a.filename,
            url: a.path ? `/${a.path}` : '',
            uploadedAt: a.createdAt,
          }));

          console.log('mapped attachments', mapped);
          setAttachments(mapped);
        }
      } catch (err) {
        setError('Failed to fetch lead');
        console.error(err);
      }
    };

    if (id) loadLead();
  }, [source, id, fetchLeadById]);

  console.log('lead', lead);
  const handleActionClick = (type: string) => {
    setShowCreateNote(false);
    setShowCreateEmail(false);
    setShowLogCall(false);
    setShowCreateTask(false);
    setShowCreateMeeting(false);

    switch (type) {
      case 'create-note':
        setShowCreateNote(true);
        break;
      case 'email':
        setShowCreateEmail(true);
        break;
      case 'call':
        setShowLogCall(true);
        break;
      case 'task':
        setShowCreateTask(true);
        break;
      case 'meeting':
        setShowCreateMeeting(true);
        break;
    }
  };

  const handleConvert = async () => {
    if (!lead || !lead.id) return;

    setStatus('submitting');

    try {
      console.log('source', source);
      // await updateLead(id, source, updatedLead);
      await updateQualifiedStatus(source, id);
      setStatus('success');
    } catch (error) {
      console.error('Lead conversion failed:', error);
      setStatus('error');
      console.log('status', status);
    }
    setCreateDeal(true);
    await refreshLeads();
  };

  const handleClosePanels = () => {
    setShowCreateNote(false);
    setShowCreateEmail(false);
    setShowLogCall(false);
    setShowCreateTask(false);
    setShowCreateMeeting(false);
  };
  const handleAddAttachment = (file: {
    id: number;
    filename: string;
    url?: string;
    uploadedAt?: string;
  }) => {
    setAttachments((prev) => [...prev, file]);
  };
  console.log('attach', attachments);
  const handleDeleteAttachment = async (fileId: number) => {
    try {
      await deleteAttachment(id!, fileId);
      setAttachments((prev) => prev.filter((att) => att.id !== fileId));
    } catch (error) {
      console.error('Delete failed:', error);
    }
  };

  const actions = [
    { icon: StickyNote, label: 'Note', value: 'create-note' },
    { icon: Mail, label: 'Email', value: 'email' },
    { icon: Phone, label: 'Call', value: 'call' },
    { icon: BookCheck, label: 'Task', value: 'task' },
    { icon: CalendarFold, label: 'Meeting', value: 'meeting' },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-3 p-4 pb-20 lg:pb-8 rounded-t-lg shadow mb-6 m-8 bg-white text-sm rounded-lg h-full overflow-y-auto scrollbar-hidden ">
      {/* Left Panel */}
      <div className="w-full lg:w-1/4 space-y-1">
        <Header
          title="Leads"
          onBack={() => navigate('/leads')}
          className="bg-white p-2 rounded-lg"
        />
        <div className="pb-6 px-2 rounded border-b-2 border-gray-100">
          {loading ? (
            <div className="text-center text-gray-500">
              Loading lead info...
            </div>
          ) : error ? (
            <div className="text-center text-red-500">{error}</div>
          ) : lead ? (
            <>
              <div className="flex flex-row gap-4 items-center mb-3">
                <div className="w-20 h-20 bg-gray-300 rounded-xl" />
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-2xl">
                    {lead.firstName} {lead.lastName}
                  </span>
                  <span className="text-sm">{lead.jobTitle}</span>
                  <span className="text-sm flex flex-wrap gap-1">
                    {lead.email}
                    <CopyButton textToCopy={lead.email} />
                  </span>
                </div>
              </div>

              <ActionButtons actions={actions} onClick={handleActionClick} />
              {showCreateNote && (
                <CreateNotePanel
                  value={noteValue}
                  onChange={setNoteValue}
                  onSubmit={handleCreateNote}
                  onClose={handleClosePanels}
                />
              )}
              {showCreateEmail && (
                <CreateEmailModal
                  fields={emailFields}
                  onChange={setEmailFields}
                  onSubmit={handleCreateEmail}
                  onClose={handleClosePanels}
                />
              )}
              {showLogCall && (
                <LogCallPanel
                  fields={callFields}
                  onChange={setCallFields}
                  onSubmit={handleLogCall}
                  onClose={handleClosePanels}
                  errors={CallError}
                />
              )}
              {showCreateTask && (
                <CreateTaskPanel
                  fields={taskFields}
                  onChange={setTaskFields}
                  onSubmit={handleCreateTask}
                  onClose={handleClosePanels}
                  errors={taskError}
                />
              )}
              {showCreateMeeting && (
                <CreateMeetingPanel
                  fields={meetingFields}
                  onChange={setMeetingFields}
                  onSubmit={handleCreateMeeting}
                  onClose={handleClosePanels}
                  errors={MeetingError}
                />
              )}
            </>
          ) : (
            <div className="text-center text-gray-500">No lead data found.</div>
          )}
        </div>
        <AboutLead lead={lead} />
      </div>

      {/* Center Panel */}
      <div className="w-full lg:w-2/4 space-y-4">
        <div className="flex flex-row justify-between gap-2">
          <SearchInputs
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Activities..."
            icon
            className="flex-5 w-full"
          />
          <Button
            variant="indigobg"
            onClick={async () => {
              setCreateDeal(true);
            }}
          >
            convert
          </Button>
          <Offcanvas
            isOpen={isCreateDeal}
            onClose={closeCreateDeal}
            title="Create Deal"
          >
            <CreateDealForm
              onCancel={closeCreateDeal}
              onSave={async (newDeal) => {
                await handleConvert();
                const newRow: Deals = {
                  id: String(newDeal.id ?? ''), // Convert number or undefined to string
                  deal_name: newDeal.deal_name ?? '',
                  amount: Number(newDeal.amount ?? ''),
                  deal_stage: newDeal.deal_stage ?? '',
                  deal_owner: newDeal.owners?.name ?? '',
                  createdAt: newDeal.createdAt ?? '',
                  close_date: newDeal.close_date ?? '',
                };
                setDealData((prev) => [...prev, newRow]);
                console.log('deal', dealData);
                setCreateDeal(false);
                navigate('/deal');
              }}
            />
          </Offcanvas>
        </div>
        <ActivityContainer
          moduleType={source}
          moduleId={String(id)}
          searchTerm={searchTerm}
        />
      </div>
      {/* Right Panel */}
      <div className="w-full lg:w-1/4 space-y-4">
        <SidebarInfo
          title="AI Lead Summary"
          attachments={attachments}
          Id={String(id)}
          onAddAttachment={handleAddAttachment}
          className="bg-white rounded-lg lg:mb-4 xl:mb-2"
          onDeleteAttachment={handleDeleteAttachment}
        />
      </div>
    </div>
  );
}

export default LeadDetailsPage;
