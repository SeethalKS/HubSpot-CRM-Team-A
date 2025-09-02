import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../../components/Shared/Details/Header';
import DetailsInfo from '../../components/Shared/Details/DetailsInfo';
import ActionButtons from '../../components/Shared/Details/ActionButtons';
import AboutInfo from '../../components/Shared/Details/AboutInfo';
import SidebarInfo from '../../components/Shared/Details/SidebarInfo';

import {
  FaStickyNote,
  FaEnvelope,
  FaPhone,
  FaRegCheckSquare,
  FaCalendarAlt,
} from 'react-icons/fa';

import { CreateEmailModal } from '../../components/modals/CreateEmailModal';
import { CreateNotePanel } from '../../components/modals/CreateNotePanel';
import { LogCallPanel } from '../../components/modals/LogCallPanel';
import { CreateTaskPanel } from '../../components/modals/CreateTaskPanel';
import { CreateMeetingPanel } from '../../components/modals/CreateMeetingPanel';

import { ModuleType } from '../../types/types';

import SearchInputs from '../../components/Shared/SearchInput/SearchInputs';
import { ActivityContainer } from '../../components/Activities/ActivityContainer';
import {
  Deals,
  deleteAttachment,
  updateDealStage,
} from '../../utils/api/DealService/dealService';
import {
  Attachment,
  useDealDetails,
} from '../../hooks/DealHook/useDealDetails';
import { useActivities } from '../../hooks/useActivities';
import { dealStageOptions, getDealFields } from '../../constant/Deal';
import EditDealForm from '../../components/DaelForms/EditDealForm';

function DealDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { deal: fetchedDeal, loading, error } = useDealDetails(String(id));

  const [searchTerm, setSearchTerm] = useState('');
  const [attachments, setAttachments] = useState<
    { id: number; filename: string; url?: string; uploadedAt?: string }[]
  >([]);

  const [deal, setDeal] = useState<Deals | null>(null);

  console.log('attachment added', attachments);

  useEffect(() => {
    if (fetchedDeal) {
      // Merge owner name into deal_owner if available
      console.log('deal', fetchedDeal);

      const mappedDeal: Deals = {
        ...(fetchedDeal as Deals),
        deal_owner: (fetchedDeal as Deals).owners?.name || 'Unknown',
      };

      setDeal(mappedDeal);

      if (
        'dealAttachments' in fetchedDeal &&
        Array.isArray(fetchedDeal.dealAttachments)
      ) {
        const mapped = fetchedDeal.dealAttachments.map((a: Attachment) => ({
          id: a.id,
          filename: a.original_name || a.filename,
          url: a.url,
          uploadedAt: a.createdAt,
        }));

        setAttachments(mapped);
      }
    }
  }, [fetchedDeal]);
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
    MeetingError,
    CallError,
  } = useActivities('deal' as ModuleType, String(id));

  const handleActionClick = (actionType: string) => {
    // Hide all panels before showing the selected one
    setShowCreateNote(false);
    setShowCreateEmail(false);
    setShowLogCall(false);
    setShowCreateTask(false);
    setShowCreateMeeting(false); // Show the selected panel

    switch (actionType) {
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
      default:
        break;
    }
  };

  const handleClose = () => {
    // This function can be used to close any open panel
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

  const handleDeleteAttachment = async (fileId: number) => {
    try {
      await deleteAttachment(id!, fileId);
      setAttachments((prev) => prev.filter((att) => att.id !== fileId));
    } catch (error) {
      console.error('Delete failed:', error);
    }
  };

  const actions = [
    { icon: FaStickyNote, label: 'Note', value: 'create-note' },
    { icon: FaEnvelope, label: 'Email', value: 'email' },
    { icon: FaPhone, label: 'Call', value: 'call' },
    { icon: FaRegCheckSquare, label: 'Task', value: 'task' },
    { icon: FaCalendarAlt, label: 'Meeting', value: 'meeting' },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6 m-4 p-4 bg-white text-sm rounded-lg">
            {/* Left Panel */}     {' '}
      <div className="w-full lg:w-1/4 space-y-4">
               {' '}
        <Header
          title="Deals"
          onBack={() => navigate('/deal')}
          className="bg-white p-4 rounded-lg"
        />
        <div className="p-4 rounded">
          {loading ? (
            <div className="text-center text-gray-500">
              Loading deal info...
            </div>
          ) : error ? (
            <div className="text-center text-red-500">{error}</div>
          ) : deal ? (
            <>
                           {' '}
              <DetailsInfo
                title={deal.deal_name}
                showIcon={false}
                amount={deal.amount}
                showAmount
                dropdownLabel="Stage"
                defaultDropdownValue={deal.deal_stage}
                dropdownOptions={dealStageOptions}
                onDropdownChange={async (stage) => {
                  if (!deal) return;

                  // prevent duplicate updates
                  if (deal.deal_stage === stage) return;

                  try {
                    await updateDealStage(deal.id!, stage);
                    setDeal((prev) =>
                      prev ? { ...prev, deal_stage: stage } : prev,
                    );
                  } catch (err) {
                    console.error('Failed to update deal stage:', err);
                  }
                }}
              />
              <ActionButtons actions={actions} onClick={handleActionClick} />
              {showCreateEmail && (
                <CreateEmailModal
                  fields={emailFields}
                  onChange={setEmailFields}
                  onClose={handleClose}
                  onSubmit={handleCreateEmail}
                />
              )}
              {showCreateNote && (
                <CreateNotePanel
                  value={noteValue}
                  onChange={setNoteValue}
                  onSubmit={handleCreateNote} // Simplified, as closing is now handled in the hook
                  onClose={handleClose}
                />
              )}
                           {' '}
              {showLogCall && (
                <LogCallPanel
                  fields={callFields}
                  onChange={setCallFields}
                  onSubmit={handleLogCall}
                  onClose={handleClose}
                  errors={CallError}
                />
              )}
                           {' '}
              {showCreateTask && (
                <CreateTaskPanel
                  fields={taskFields}
                  onChange={setTaskFields}
                  onSubmit={handleCreateTask}
                  onClose={handleClose}
                  errors={taskError}
                />
              )}
                           {' '}
              {showCreateMeeting && (
                <CreateMeetingPanel
                  fields={meetingFields}
                  onChange={setMeetingFields}
                  onSubmit={handleCreateMeeting}
                  onClose={handleClose}
                  errors={MeetingError}
                />
              )}
                         {' '}
            </>
          ) : (
            <div className="text-center text-gray-500">
                            Loading deal info...            {' '}
            </div>
          )}
                 {' '}
        </div>
               {' '}
        <div className="p-1 rounded">
                   {' '}
          {deal && (
            <AboutInfo
              title="About this Deal"
              className="bg-white p-6 rounded-lg shadow border border-gray-200"
              data={deal as Deals}
              fields={getDealFields(deal)}
              onUpdate={(updatedDeal) => setDeal(updatedDeal)}
              EditFormComponent={EditDealForm}
            />
          )}
                 {' '}
        </div>
             {' '}
      </div>
            {/* Center Panel */}     {' '}
      <div className="w-full lg:w-2/4 space-y-4">
               {' '}
        <div className="pt-2">
                   {' '}
          <SearchInputs
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
            }}
            placeholder="  Search Activities ..."
            icon
            className="w-full"
          />
                 {' '}
        </div>
               {' '}
        <ActivityContainer
          moduleType="deal"
          moduleId={String(id)}
          searchTerm={searchTerm}
        />
             {' '}
      </div>
            {/* Right Panel */}     {' '}
      <div className="w-full lg:w-1/4 space-y-4">
               {' '}
        <SidebarInfo
          title="AI Deal Summary"
          attachments={attachments}
          Id={String(id)}
          onAddAttachment={handleAddAttachment}
          className="bg-white rounded-lg"
          onDeleteAttachment={handleDeleteAttachment}
        />
             {' '}
      </div>
         {' '}
    </div>
  );
}

export default DealDetailsPage;
