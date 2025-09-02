import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ActivityContainer } from '../../components/Activities/ActivityContainer';
import { CreateNotePanel } from '../../components/modals/CreateNotePanel';
import { CreateMeetingPanel } from '../../components/modals/CreateMeetingPanel';
import { CreateEmailModal } from '../../components/modals/CreateEmailModal';
import { CreateTaskPanel } from '../../components/modals/CreateTaskPanel';
import { LogCallPanel } from '../../components/modals/LogCallPanel';
import {
  deleteAttachment,
  updateTicketStage,
} from '../../utils/api/Tickets/ticketService';
import Header from '../../components/Shared/Details/Header';
import DetailsInfo from '../../components/Shared/Details/DetailsInfo';
import ActionButtons from '../../components/Shared/Details/ActionButtons';
import {
  FaStickyNote,
  FaEnvelope,
  FaPhone,
  FaRegCheckSquare,
  FaCalendarAlt,
} from 'react-icons/fa';
import { Attachment, Ticket } from '../../types/index';
import SearchInputs from '../../components/Shared/SearchInput/SearchInputs';
import { useActivities } from '../../hooks/useActivities';
import EditTicketModal from '../../components/TicketFOrms/EditTicketModal';
import { useTicketDetails } from '../../hooks/TicketHook/useTicketDetails';
import SidebarInfo from '../../components/Shared/Details/SidebarInfo';
import AboutInfo from '../../components/Shared/Details/AboutInfo';
import { getTicketFields } from '../../constant/Tickets';

const TicketDetailView = () => {
  const { ticketId } = useParams<{ ticketId: string }>();
  const navigate = useNavigate();
  const { ticket, loading, error, updateStatus, updateTicket } =
    useTicketDetails(ticketId);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [ticketData, setTicketData] = useState<Ticket | null>(null);
  const [attachments, setAttachments] = useState<
    { id: number; filename: string; url?: string; uploadedAt?: string }[]
  >([]);

  useEffect(() => {
    if (ticket) {
      const mappedAttachments =
        'ticketAttachment' in ticket && Array.isArray(ticket.ticketAttachment)
          ? ticket.ticketAttachment.map((a: Attachment) => ({
              id: a.id,
              filename: a.original_name || a.filename,
              url: a.path ? `/${a.path}` : '',
              uploadedAt: a.createdAt,
            }))
          : [];

      setAttachments(mappedAttachments);

      const mappedTicket: Ticket = {
        ...(ticket as Ticket),
        ticket_owner: (ticket as Ticket).owner?.name || 'Unknown',
      };

      setTicketData(mappedTicket);
    }
  }, [ticket]);

  const EditTicketFormWrapper: React.FC<{
    initialData: Ticket;
    onCancel: () => void;
    onSave: (updated: Ticket) => void;
  }> = ({ initialData, onCancel, onSave }) => {
    return (
      <EditTicketModal
        isOpen={true}
        ticket={initialData}
        onSave={onSave}
        onClose={onCancel}
      />
    );
  };

  const {
    showCreateNote,
    setShowCreateNote,
    noteValue,
    setNoteValue,
    handleCreateNote,
    showCreateEmail,
    setShowCreateEmail,
    emailFields,
    setEmailFields,
    handleCreateEmail,
    showCreateMeeting,
    setShowCreateMeeting,
    meetingFields,
    setMeetingFields,
    handleCreateMeeting,
    showCreateTask,
    setShowCreateTask,
    taskFields,
    setTaskFields,
    handleCreateTask,
    showLogCall,
    setShowLogCall,
    callFields,
    setCallFields,
    handleLogCall,
    taskError,
    MeetingError,
    CallError,
  } = useActivities('ticket', ticketId || '');

  const handleSaveEditedTicket = async (updatedTicket: Ticket) => {
    try {
      await updateTicket(updatedTicket);
      setIsEditModalOpen(false);
    } catch (error) {
      console.error('Error updating ticket:', error);
    }
  };

  const handleStatusChange = async (status: string) => {
    if (!ticket) return;
    try {
      await updateTicketStage(ticket.id, status as Ticket['status']);
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleBack = () => {
    navigate('/tickets');
  };

  const handleActionClick = (actionType: string) => {
    // Hide all panels before showing the selected one
    setShowCreateNote(false);
    setShowCreateEmail(false);
    setShowLogCall(false);
    setShowCreateTask(false);
    setShowCreateMeeting(false);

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
      await deleteAttachment(ticket.id!, fileId);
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

  const statusOptions = [
    { value: 'New', label: 'New' },
    { value: 'Waiting on contact', label: 'Waiting on contact' },
    { value: 'Waiting on us', label: 'Waiting on us' },
    { value: 'Closed', label: 'Closed' },
  ];

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">Loading ticket...</div>
    );
  }

  if (error || !ticket) {
    return (
      <div className="p-6 text-center text-gray-500">
        <p>{error || 'Ticket not found.'}</p>
        <button
          className="mt-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
          onClick={handleBack}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6 m-4 p-4 bg-white text-sm rounded-lg">
      {/* Left Panel */}
      <div className="w-full lg:w-1/4 space-y-4">
        <Header
          title="Tickets"
          onBack={handleBack}
          className="bg-white p-4 rounded-lg"
        />

        <div className="p-4 rounded">
          {ticketData ? (
            <>
              <DetailsInfo
                title={ticketData.name}
                dropdownLabel="Status"
                showIcon={false}
                defaultDropdownValue={ticketData.status}
                dropdownOptions={statusOptions}
                onDropdownChange={handleStatusChange}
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
                  onSubmit={handleCreateNote}
                  onClose={handleClose}
                />
              )}
              {showLogCall && (
                <LogCallPanel
                  fields={callFields}
                  onChange={setCallFields}
                  onSubmit={handleLogCall}
                  onClose={handleClose}
                  errors={CallError}
                />
              )}
              {showCreateTask && (
                <CreateTaskPanel
                  fields={taskFields}
                  onChange={setTaskFields}
                  onSubmit={handleCreateTask}
                  onClose={handleClose}
                  errors={taskError}
                />
              )}
              {showCreateMeeting && (
                <CreateMeetingPanel
                  fields={meetingFields}
                  onChange={setMeetingFields}
                  onSubmit={handleCreateMeeting}
                  onClose={handleClose}
                  errors={MeetingError}
                />
              )}
            </>
          ) : (
            <div className="text-center text-gray-500">
              Loading ticket info....
            </div>
          )}
        </div>

        <div className="p-1 rounded">
          {ticketData && (
            <AboutInfo
              title="About this Ticket"
              className="bg-white p-6 rounded-lg shadow border border-gray-200"
              data={ticketData as Ticket}
              fields={getTicketFields(ticketData)}
              onUpdate={(updatedTicket) =>
                setTicketData(updatedTicket as Ticket)
              }
              EditFormComponent={EditTicketFormWrapper}
            />
          )}
        </div>
      </div>

      {/* Middle Panel */}
      <div className="w-full lg:w-2/4 space-y-4">
        <div className="pt-2">
          <SearchInputs
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Activities ..."
            icon
            className="w-full"
          />
        </div>

        <ActivityContainer
          moduleType="ticket"
          moduleId={String(ticketId)}
          searchTerm={searchTerm}
        />
      </div>

      {/* Right Panel */}
      <div className="w-full lg:w-1/4 space-y-4">
        <SidebarInfo
          title="AI Ticket Summary"
          attachments={attachments}
          Id={String(ticketId)}
          onAddAttachment={handleAddAttachment}
          className="bg-white rounded-lg"
          onDeleteAttachment={handleDeleteAttachment}
        />
      </div>
    </div>
  );
};

export default TicketDetailView;
