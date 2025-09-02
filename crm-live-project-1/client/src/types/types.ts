export type ActivityType = 'task' | 'call' | 'meeting' | 'email' | 'note';
export type ActivityStatus = 'overdue' | 'pending' | 'completed';
export type ModuleType = 'lead' | 'company' | 'deal' | 'ticket';
export type TaskType = 'To-Do' | 'Follow-Up';
export type Priority = 'High' | 'Medium' | 'Low';

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  date: string;
  time: string;
  status: ActivityStatus;
  connected?: string;
  assignee?: number;
  assignedUser?: UserDetails;
  sender?: string;
  moduleType: ModuleType;
  moduleId: string;
  TaskType?: TaskType;
  priority?: Priority;
  organizer?: string;
  duration?: string;
  attendees?: number[];
  reminder?: string;
  location?: string;
  createdAt?: Date;
  // Email-specific fields
  recipients?: string;
  cc?: string;
  bcc?: string;
  leadName?: string;
  companyName?: string;
  ticketName?: string;
  dealName?: string;
}

export interface EmailFields {
  sender: string;
  recipients: string;
  cc: string;
  bcc: string;
  subject: string;
  body: string;
}

export interface CallFields {
  connected: string;
  outcome: string;
  date: string;
  time: string;
  note: string;
}

export interface TaskFields {
  name: string;
  dueDate: string;
  dueTime: string;
  // type: TaskType;
  type: string;
  priority: string;
  assignee: number;
  note: string;
}

export interface MeetingFields {
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  attendees: number[];
  location: string;
  reminder: string;
  note: string;
}

export interface UserDetails {
  id: number;
  firstName: string;
  lastName: string;
  fullName?: string; // Add this if you created the virtual field on the backend
}
