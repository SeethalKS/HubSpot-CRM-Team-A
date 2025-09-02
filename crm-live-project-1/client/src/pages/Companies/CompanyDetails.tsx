import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaRegPenToSquare } from 'react-icons/fa6';
import { ChevronLeft, Mail, Phone, Calendar } from 'lucide-react';
import { LuCalendarCheck2 } from 'react-icons/lu';

import { ActivityContainer } from '../../components/Activities/ActivityContainer';
import { CreateNotePanel } from '../../components/modals/CreateNotePanel';
import { CreateEmailModal } from '../../components/modals/CreateEmailModal';
import { LogCallPanel } from '../../components/modals/LogCallPanel';
import { CreateTaskPanel } from '../../components/modals/CreateTaskPanel';
import { CreateMeetingPanel } from '../../components/modals/CreateMeetingPanel';
import { useActivities } from '../../hooks/useActivities';
import Offcanvas from '../../components/Shared/Offcanvas/Offcanvas';
import { updateCompany } from '../../utils/api/Companies/companies';
import { useCompanyContext } from '../../context/CompanyContext';
import SearchInputs from '../../components/Shared/SearchInput/SearchInputs';
import SidebarInfo from '../../components/Shared/Details/SidebarInfo';
import { deleteAttachment } from '../../utils/api/Companies/companies';
import AboutCompanyInfo from '../../components/CompanyDetails/CompanyProfile/AboutInfo';
import EditCompany from '../../components/Companies/EditCompany';
import { Company, Attachment } from '../../types/company';
import { companyFields } from '../../constant/companies';
import CopyButton from '../../components/CompanyDetails/CompanyProfile/CopyButton';

type ActivityType = 'note' | 'email' | 'call' | 'task' | 'meeting';
interface ActivityButtonConfig {
  icon: React.ElementType;
  label: string;
  type: ActivityType;
}

const CompanyDetails: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isEditDrawerOpen, setEditDrawerOpen] = useState(false);
  const { getCompanyById, refreshCompanies } = useCompanyContext();
  const [searchTerm, setSearchTerm] = useState('');
  const companyFromContext = getCompanyById(id || '');
  const [company, setCompany] = useState<Company | null>(
    companyFromContext || null,
  );
  const [attachments, setAttachments] = useState<
    { id: number; filename: string; url?: string; uploadedAt?: string }[]
  >([]);
  // ✅ Load company data and attachments when companyFromContext changes
  useEffect(() => {
    if (companyFromContext) {
      setCompany(companyFromContext);

      const mappedAttachments =
        'companiesAttachments' in companyFromContext &&
        Array.isArray(companyFromContext.companiesAttachments)
          ? companyFromContext.companiesAttachments.map((a: Attachment) => ({
              id: a.id,
              filename: a.original_name || a.filename,
              url: a.path ? `/${a.path}` : '',
              uploadedAt: a.createdAt,
            }))
          : [];

      setAttachments(mappedAttachments);
    }
  }, [companyFromContext]);

  const handleCompanyUpdate = async (updated: Company) => {
    try {
      await updateCompany(updated.id, updated);
      await refreshCompanies();
      // Update local state with the updated company data
      setCompany(updated);
    } catch (err) {
      console.error('Update failed:', err);
    }
  };

  const {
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
    taskError,
    CallError,
    MeetingError,
  } = useActivities('company', company?.id?.toString() || '');

  const handleDrawerAction = (type: ActivityType) => {
    switch (type) {
      case 'note':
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

  const activityButtons: ActivityButtonConfig[] = [
    { icon: FaRegPenToSquare, label: 'Note', type: 'note' },
    { icon: Mail, label: 'Email', type: 'email' },
    { icon: Phone, label: 'Call', type: 'call' },
    { icon: Calendar, label: 'Task', type: 'task' },
    { icon: LuCalendarCheck2, label: 'Meeting', type: 'meeting' },
  ];

  const handleAddAttachment = async (file: {
    id: number;
    filename: string;
    url?: string;
    uploadedAt?: string;
  }) => {
    setAttachments((prev) => [...prev, file]);
    // ✅ Refresh the companies list in context
    await refreshCompanies();
  };

  const handleDeleteAttachment = async (fileId: number) => {
    try {
      await deleteAttachment(company!.id!, fileId);
      setAttachments((prev) => prev.filter((att) => att.id !== fileId));
      // ✅ Refresh the companies list in context after deletion too
      await refreshCompanies();
    } catch (error) {
      console.error('Delete failed:', error);
    }
  };

  if (!company) {
    return (
      <div className="p-6 text-center text-gray-500">Company not found.</div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="bg-white p-6 rounded-lg shadow-md flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-[22%] space-y-6">
            <div className="flex items-center">
              <button
                onClick={() => navigate('/companies')}
                className="flex items-center gap-1 hover:underline font-semibold"
              >
                <ChevronLeft /> <span>Companies</span>
              </button>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
              <div className="bg-gray-200 rounded-lg w-20 h-20 p-2 flex items-center justify-center" />
              <div>
                <h3 className="text-base font-semibold mb-1">
                  {company.companyName || 'No name available'}
                </h3>
                <div className="text-sm font-medium mb-1">
                  {company.industryType}
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-gray-600 text-sm m-0">
                    {company.domainName?.toLowerCase() || 'domain unavailable'}
                  </p>
                  <CopyButton textToCopy={company.domainName} />
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg py-2 px-2 flex flex-wrap items-center justify-start gap-4 max-w-[280px]">
              {activityButtons.map(({ icon: Icon, label, type }) => (
                <div key={type} className="flex flex-col items-center">
                  <div
                    onClick={() => handleDrawerAction(type)}
                    className="border border-gray-300 rounded-lg bg-white p-2 flex items-center justify-center cursor-pointer"
                  >
                    <Icon className="size-4 text-indigo-600" />
                  </div>
                  <span className="text-xs mt-1">{label}</span>
                </div>
              ))}
            </div>
            <AboutCompanyInfo
              title="About this company"
              data={company}
              fields={companyFields}
              onEditClick={() => setEditDrawerOpen(true)}
            />
          </div>
          <div className="w-full lg:w-3/5 space-y-4">
            <div className="mb-4 relative w-full">
              <SearchInputs
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Activities ..."
                icon
                className="w-full"
              />
            </div>
            <div className="flex-1 bg-white relative">
              <ActivityContainer
                moduleType="company"
                moduleId={company.id.toString()}
                searchTerm={searchTerm}
              />
            </div>
          </div>
          <div className="w-full lg:w-1/5 space-y-4">
            <SidebarInfo
              title="AI Deal Summary"
              attachments={attachments}
              Id={String(id)}
              onAddAttachment={handleAddAttachment}
              className="bg-white rounded-lg"
              onDeleteAttachment={handleDeleteAttachment}
            />
          </div>
        </div>
      </div>
      {showCreateNote && (
        <CreateNotePanel
          value={noteValue}
          onChange={setNoteValue}
          onClose={() => setShowCreateNote(false)}
          onSubmit={(e) => {
            handleCreateNote(e);
            setShowCreateNote(false);
          }}
        />
      )}
      {showCreateEmail && (
        <CreateEmailModal
          fields={emailFields}
          onChange={setEmailFields}
          onClose={() => setShowCreateEmail(false)}
          onSubmit={(e) => {
            handleCreateEmail(e);
            setShowCreateEmail(false);
          }}
        />
      )}
      {showLogCall && (
        <LogCallPanel
          fields={callFields}
          onChange={setCallFields}
          onClose={() => setShowLogCall(false)}
          onSubmit={(e) => {
            handleLogCall(e);
            // setShowLogCall(false);
          }}
          errors={CallError}
        />
      )}
      {showCreateTask && (
        <CreateTaskPanel
          fields={taskFields}
          onChange={setTaskFields}
          onClose={() => setShowCreateTask(false)}
          onSubmit={(e) => {
            handleCreateTask(e);
            // setShowCreateTask(false);
          }}
          errors={taskError}
        />
      )}
      {showCreateMeeting && (
        <CreateMeetingPanel
          fields={meetingFields}
          onChange={setMeetingFields}
          onClose={() => setShowCreateMeeting(false)}
          onSubmit={(e) => {
            handleCreateMeeting(e);
            // setShowCreateMeeting(false);
          }}
          errors={MeetingError}
        />
      )}
      {isEditDrawerOpen && company && (
        <Offcanvas
          isOpen={isEditDrawerOpen}
          onClose={() => setEditDrawerOpen(false)}
          title="Edit Company"
        >
          <EditCompany
            company={company}
            onSave={async (updatedData) => {
              await handleCompanyUpdate(updatedData);
              setEditDrawerOpen(false);
            }}
            onClose={() => setEditDrawerOpen(false)}
          />
        </Offcanvas>
      )}
    </div>
  );
};

export default CompanyDetails;
