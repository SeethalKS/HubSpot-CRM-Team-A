import { useState } from 'react';
import {
  Activity,
  EmailFields,
  CallFields,
  TaskFields,
  MeetingFields,
  TaskType,
  Priority,
} from '../types/types';
import { createActivity } from '../utils/api/activities';
import { useActivitiesContext } from '../Context/ActivitiesContext';
import { useEffect } from 'react';
import { ModuleType } from '../types/types';
import { loggedUser } from '../utils/helper/username';
import { validateForm, ValidationRule } from '../utils/validation/validation';

export const useActivities = (moduleType: ModuleType, moduleId: string) => {
  const { activities, addActivity, updateActivities } = useActivitiesContext();
  const [activeTab, setActiveTab] = useState('activity');
  const [showCreateNote, setShowCreateNote] = useState(false);
  const [showCreateEmail, setShowCreateEmail] = useState(false);
  const [showLogCall, setShowLogCall] = useState(false);
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [showCreateMeeting, setShowCreateMeeting] = useState(false);
  const [noteValue, setNoteValue] = useState('');
  const [emailFields, setEmailFields] = useState<EmailFields>({
    sender: loggedUser() ?? 'Unknown Sender',
    recipients: '',
    cc: '',
    bcc: '',
    subject: '',
    body: '',
  });
  const [callFields, setCallFields] = useState<CallFields>({
    connected: loggedUser() ?? 'Unknown Sender',
    outcome: '',
    date: '',
    time: '',
    note: '',
  });
  const [taskFields, setTaskFields] = useState<TaskFields>({
    name: '',
    dueDate: '',
    dueTime: '',
    type: '',
    priority: '',
    assignee: 0,
    note: '',
  });
  const [meetingFields, setMeetingFields] = useState<MeetingFields>({
    title: '',
    date: '',
    startTime: '',
    endTime: '',
    attendees: [],
    location: '',
    reminder: '',
    note: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [taskError, setTaskError] = useState<
    Partial<Record<keyof TaskFields, string>>
  >({});
  const [MeetingError, setMeetingError] = useState<
    Partial<Record<keyof MeetingFields, string>>
  >({});
  const [CallError, setCallError] = useState<
    Partial<Record<keyof MeetingFields, string>>
  >({});

  useEffect(() => {
    const loadActivities = async () => {
      setIsLoading(true);
      setError(null);
      try {
        await updateActivities(moduleType, moduleId);
      } catch (err) {
        console.error('Activity load error:', err);
        setError(
          err instanceof Error ? err : new Error('Failed to load activities'),
        );
      } finally {
        setIsLoading(false);
      }
    };
    loadActivities();
  }, [moduleType, moduleId]);

  const filteredActivities = Array.isArray(activities)
    ? activities.filter(
        (a) => a.moduleType === moduleType && a.moduleId === moduleId,
      )
    : [];

  const handleCreateNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteValue.trim()) return;
    const now = new Date();
    const newNote: Activity = {
      id: (activities.length + 1).toString(),
      type: 'note',
      title: 'Note',
      sender: loggedUser() ?? 'Unknown Sender',
      description: noteValue,
      date:
        now.toLocaleDateString(undefined, {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }) +
        ' at ' +
        now.toLocaleTimeString(undefined, {
          hour: '2-digit',
          minute: '2-digit',
        }),
      time: now.toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'completed',
      moduleType,
      moduleId,
    };
    const createdNote = await createActivity(newNote);
    addActivity(createdNote);
    setNoteValue('');
    setShowCreateNote(false);
  };

  const handleCreateEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !emailFields.recipients.trim() ||
      !emailFields.subject.trim() ||
      !emailFields.body.trim()
    )
      return;
    const now = new Date();
    const newEmail: Activity = {
      id: (activities.length + 1).toString(),
      type: 'email',
      title: emailFields.subject,
      description: emailFields.body,
      date:
        now.toLocaleDateString(undefined, {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }) +
        ' at ' +
        now.toLocaleTimeString(undefined, {
          hour: '2-digit',
          minute: '2-digit',
        }),
      time: now.toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'completed',
      moduleType,
      moduleId,
      sender: emailFields.sender,
      recipients: emailFields.recipients,
      cc: emailFields.cc,
      bcc: emailFields.bcc,
    };
    const createdEmail = await createActivity(newEmail);
    addActivity(createdEmail);
    setEmailFields({
      sender: loggedUser() ?? 'Unknown Sender',
      recipients: '',
      cc: '',
      bcc: '',
      subject: '',
      body: '',
    });
    setShowCreateEmail(false);
  };

  const handleLogCall = async (e: React.FormEvent) => {
    e.preventDefault();
    const rules: ValidationRule<CallFields>[] = [
      { field: 'connected', required: false },
      { field: 'outcome', required: true },
      { field: 'date', required: true },
      { field: 'time', required: true },
      { field: 'note', required: true },
    ];

    const formErrors = validateForm(callFields, rules);

    if (Object.keys(formErrors).length > 0) {
      setCallError(formErrors);
      return;
    }
    const newCall: Activity = {
      id: '',
      type: 'call',
      title: `${callFields.connected}`,
      description: callFields.note,
      date: `${callFields.date} at ${callFields.time}`,
      time: callFields.time,
      status: 'completed',
      moduleType,
      moduleId,
    };
    const createdCall = await createActivity(newCall);
    addActivity(createdCall);
    setCallFields({ connected: '', outcome: '', date: '', time: '', note: '' });
    setTaskError({});
    setShowLogCall(false);
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    const rules: ValidationRule<TaskFields>[] = [
      { field: 'name', required: true },
      { field: 'dueDate', required: true },
      { field: 'dueTime', required: true },
      { field: 'type', required: true },
      { field: 'priority', required: true },
      { field: 'assignee', required: true },
      { field: 'note', required: true },
    ];
    const formErrors = validateForm(taskFields, rules);

    if (Object.keys(formErrors).length > 0) {
      setTaskError(formErrors);
      return;
    }
    const newTask: Activity = {
      id: (activities.length + 1).toString(),
      type: 'task',
      title: `Task assigned to ${taskFields.assignee}`,
      description: taskFields.note,
      date: `${taskFields.dueDate} at ${taskFields.dueTime}`,
      time: taskFields.dueTime,
      status: 'pending',
      assignee: taskFields.assignee,
      moduleType,
      moduleId,
      TaskType: taskFields.type as TaskType,
      priority: taskFields.priority as Priority,
    };
    const createdTask = await createActivity(newTask);
    addActivity(createdTask);
    setTaskFields({
      name: '',
      dueDate: '',
      dueTime: '',
      type: '',
      priority: '',
      assignee: 0,
      note: '',
    });
    setTaskError({});
    setShowCreateTask(false);
  };

  const handleCreateMeeting = async (e: React.FormEvent) => {
    e.preventDefault();
    const rules: ValidationRule<MeetingFields>[] = [
      { field: 'title', required: true },
      { field: 'date', required: true },
      { field: 'startTime', required: true },
      { field: 'endTime', required: true },
      { field: 'attendees', required: true },
      { field: 'location', required: true },
      { field: 'reminder', required: true },
      { field: 'note', required: true },
    ];

    const formErrors = validateForm(meetingFields, rules);

    if (Object.keys(formErrors).length > 0) {
      setMeetingError(formErrors);
      return;
    }

    // Calculate duration in hours
    const start = new Date(`${meetingFields.date}T${meetingFields.startTime}`);
    const end = new Date(`${meetingFields.date}T${meetingFields.endTime}`);
    const durationInMs = end.getTime() - start.getTime();
    const durationInHours = (durationInMs / (1000 * 60 * 60)).toFixed(1);
    const durationText = `${durationInHours} hr`;

    const newMeeting: Activity = {
      id: (activities.length + 1).toString(),
      type: 'meeting',
      title: meetingFields.title,
      description: meetingFields.note,
      date: `${meetingFields.date} at ${meetingFields.startTime}`,
      time: meetingFields.startTime,
      status: 'pending',
      moduleType,
      moduleId,
      organizer: loggedUser() ?? 'Unknown Sender',
      attendees: meetingFields.attendees,
      location: meetingFields.location,
      reminder: meetingFields.reminder,
      duration: durationText,
    };
    const createdMeeting = await createActivity(newMeeting);
    addActivity(createdMeeting);
    setMeetingFields({
      title: '',
      date: '',
      startTime: '',
      endTime: '',
      attendees: [],
      location: '',
      reminder: '',
      note: '',
    });
    setTaskError({});
    setShowCreateMeeting(false);
  };

  return {
    activities: filteredActivities,
    isLoading,
    error,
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
    refreshActivities: () => updateActivities(moduleType, moduleId),
  };
};
