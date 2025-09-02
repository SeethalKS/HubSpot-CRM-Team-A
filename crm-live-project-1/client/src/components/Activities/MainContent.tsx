import React from 'react';
import { ActivityTabs } from './ActivityTabs';
import { UpcomingActivities } from '../Tabs/UpcomingActivities';
import { CreateNotePanel } from '../modals/CreateNotePanel';
import { CreateEmailModal } from '../modals/CreateEmailModal';
import { LogCallPanel } from '../modals/LogCallPanel';
import { CreateTaskPanel } from '../modals/CreateTaskPanel';
import { CreateMeetingPanel } from '../modals/CreateMeetingPanel';

import { NotesTab } from '../Tabs/NoteTab';
import { EmailsTab } from '../Tabs/EmailTab';
import { CallsTab } from '../Tabs/CallsTab';
import { TasksTab } from '../Tabs/TasksTab';
import { MeetingsTab } from '../Tabs/MeetingsTab';
import { ModuleType } from '../../types/types';
import { useActivities } from '../../hooks/useActivities';

interface MainContentProps {
  moduleType: ModuleType;
  moduleId: string;
  searchTerm: string;
}
export const MainContent: React.FC<MainContentProps> = ({
  moduleType,
  moduleId,
  searchTerm,
}) => {
  const {
    activities,
    activeTab,
    setActiveTab,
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
    MeetingError,
    CallError,
  } = useActivities(moduleType, moduleId);

  const handleEmailFieldsChange = (fields: typeof emailFields) =>
    setEmailFields(fields);
  const handleCallFieldsChange = (fields: typeof callFields) =>
    setCallFields(fields);
  const handleTaskFieldsChange = (fields: typeof taskFields) =>
    setTaskFields(fields);
  const handleMeetingFieldsChange = (fields: typeof meetingFields) =>
    setMeetingFields(fields);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'activity':
        return (
          <UpcomingActivities activities={activities} searchTerm={searchTerm} />
        );
      case 'notes':
        return (
          <NotesTab
            activities={activities}
            onCreateNote={() => setShowCreateNote(true)}
          />
        );
      case 'emails':
        return (
          <EmailsTab
            activities={activities}
            onCreateEmail={() => setShowCreateEmail(true)}
          />
        );
      case 'calls':
        return (
          <CallsTab
            activities={activities}
            onLogCall={() => setShowLogCall(true)}
          />
        );
      case 'tasks':
        return (
          <TasksTab
            activities={activities}
            onCreateTask={() => setShowCreateTask(true)}
          />
        );
      case 'meetings':
        return (
          <MeetingsTab
            activities={activities}
            onCreateMeeting={() => setShowCreateMeeting(true)}
          />
        );
      default:
        return (
          <UpcomingActivities activities={activities} searchTerm={searchTerm} />
        );
    }
  };

  return (
    <div className="flex-1 bg-white relative">
      <ActivityTabs
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          setShowCreateNote(false);
          setShowCreateEmail(false);
          setShowLogCall(false);
          setShowCreateTask(false);
          setShowCreateMeeting(false);
        }}
      />
      {renderTabContent()}
      {showCreateNote && (
        <CreateNotePanel
          value={noteValue}
          onChange={setNoteValue}
          onClose={() => setShowCreateNote(false)}
          onSubmit={handleCreateNote}
        />
      )}
      {showCreateEmail && (
        <CreateEmailModal
          fields={emailFields}
          onChange={handleEmailFieldsChange}
          onClose={() => setShowCreateEmail(false)}
          onSubmit={handleCreateEmail}
        />
      )}

      {showLogCall && (
        <LogCallPanel
          fields={callFields}
          onChange={handleCallFieldsChange}
          onClose={() => setShowLogCall(false)}
          onSubmit={handleLogCall}
          errors={CallError}
        />
      )}

      {showCreateTask && (
        <CreateTaskPanel
          fields={taskFields}
          onChange={handleTaskFieldsChange}
          onClose={() => setShowCreateTask(false)}
          onSubmit={handleCreateTask}
          errors={taskError}
        />
      )}

      {showCreateMeeting && (
        <CreateMeetingPanel
          fields={meetingFields}
          onChange={handleMeetingFieldsChange}
          onClose={() => setShowCreateMeeting(false)}
          onSubmit={handleCreateMeeting}
          errors={MeetingError}
        />
      )}
    </div>
  );
};
