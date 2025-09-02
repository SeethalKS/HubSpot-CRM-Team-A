import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Check } from 'lucide-react';
import { Activity } from '../../types/types';
import { UniformTabContainer } from './UniformTabContainer';
import { formatDateTimeDisplay } from '../../utils/helper/dateUtils.ts';
interface UpcomingActivitiesProps {
  activities: Activity[];
  searchTerm: string;
}

export const UpcomingActivities: React.FC<UpcomingActivitiesProps> = ({
  activities,
  searchTerm,
}) => {
  const now = new Date();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>(
    {},
  );
  const [callOutcomes, setCallOutcomes] = useState<Record<string, string>>({});
  const [callDurations, setCallDurations] = useState<Record<string, string>>(
    {},
  );

  const toggleExpanded = (id: string) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const toggleCompletion = (id: string) =>
    setCompletedTasks((prev) => ({ ...prev, [id]: !prev[id] }));

  const getDateOnly = (dateStr: string) => {
    try {
      if (!dateStr || dateStr.trim() === '') return new Date();
      const [datePart] = dateStr.split(' at ');
      let date = new Date(datePart);
      if (isNaN(date.getTime())) {
        date = new Date(dateStr);
      }
      return isNaN(date.getTime()) ? new Date() : date;
    } catch {
      return new Date();
    }
  };

  const filteredActivities = activities.filter((activity) => {
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    const safeIncludes = (
      field: string | number | null | undefined,
    ): boolean => {
      if (field == null) {
        return false;
      }
      return String(field).toLowerCase().includes(lowerCaseSearchTerm);
    };

    return (
      safeIncludes(activity.title) ||
      safeIncludes(activity.description) ||
      safeIncludes(activity.assignee) ||
      safeIncludes(activity.type)
    );
  });

  const upcoming: Activity[] = [];
  const today: Activity[] = [];
  const past: Activity[] = [];

  filteredActivities.forEach((activity) => {
    const activityDate = getDateOnly(activity.date);
    if (isNaN(activityDate.getTime())) {
      console.warn(
        `Invalid date for activity ${activity.id}: ${activity.date}`,
      );
      return;
    }

    const todayDate = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
    );
    const activityDay = new Date(
      activityDate.getFullYear(),
      activityDate.getMonth(),
      activityDate.getDate(),
    );

    if (activityDay > todayDate) {
      upcoming.push(activity);
    } else if (activityDay.getTime() === todayDate.getTime()) {
      today.push(activity);
    } else {
      past.push(activity);
    }
  });

  const groupByMonthYear = (acts: Activity[]) =>
    acts.reduce(
      (acc, act) => {
        const date = getDateOnly(act.date);
        const key = date.toLocaleString('en-US', {
          month: 'long',
          year: 'numeric',
        });
        if (!acc[key]) acc[key] = [];
        acc[key].push(act);
        return acc;
      },
      {} as Record<string, Activity[]>,
    );

  const renderTask = (task: Activity) => {
    const isExpanded = expanded[task.id];
    const isCompleted = completedTasks[task.id];
    const isOverdue = getDateOnly(task.date) < new Date() && !isCompleted;

    return (
      <div
        key={task.id}
        className="border rounded-md bg-white p-4 w-full shadow-sm"
      >
        <div className="w-full">
          <div className="flex items-start gap-1">
            <div
              className="cursor-pointer"
              onClick={() => toggleExpanded(task.id)}
            >
              {isExpanded ? (
                <ChevronRight className="w-4 h-4 text-[#6436e2] flex-shrink-0 mt-0.5" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#6436e2] flex-shrink-0 mt-0.5" />
              )}
            </div>
            <div className="w-full min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div
                  className="flex items-center space-x-1.5 min-w-0 mb-1 sm:mb-0 cursor-pointer"
                  onClick={() => toggleExpanded(task.id)}
                >
                  <span className="text-sm font-bold text-gray-900 flex-shrink-0">
                    Task
                  </span>
                  <span className="truncate text-sm text-gray-800">
                    assigned to{' '}
                    {task.assignedUser
                      ? `${task.assignedUser.firstName} ${task.assignedUser.lastName}`
                      : 'N/A'}
                  </span>
                </div>

                <span
                  className={`text-xs whitespace-nowrap sm:ml-4 flex-shrink-0 ${
                    isOverdue ? 'text-red-500' : 'text-gray-500'
                  }`}
                >
                  {isOverdue && (
                    <span className="font-semibold">Overdue: </span>
                  )}
                  {formatDateTimeDisplay(task.date)}
                </span>
              </div>

              <div className="pt-2 pb-1 flex items-center gap-2">
                <button
                  className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                    isCompleted
                      ? 'bg-indigo-600 border-indigo-600'
                      : 'border-gray-400'
                  } hover:border-indigo-500 transition`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleCompletion(task.id);
                  }}
                >
                  {isCompleted && <Check className="w-3 h-3 text-white" />}
                </button>
                <span className="text-sm text-gray-900">
                  Prepare quote for{' '}
                  {task.ticketName ||
                    task.dealName ||
                    task.leadName ||
                    task.companyName}
                </span>
              </div>
            </div>
          </div>
          <div
            className={`overflow-hidden transition-all duration-300 ${
              isExpanded ? 'max-h-[500px]' : 'max-h-0'
            }`}
          >
            <div className="pt-2 pl-7">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#ebf1f5] p-3 rounded-md text-sm text-gray-800">
                <div>
                  <span className="text-gray-500 block mb-1">Due Date</span>
                  <div className="font-medium">
                    {formatDateTimeDisplay(task.date)}
                  </div>
                </div>
                <div>
                  <span className="text-gray-500 block mb-1">Priority</span>
                  <div className="font-medium">
                    {task.priority || 'Not set'}
                  </div>
                </div>
                <div>
                  <span className="text-gray-500 block mb-1">Type</span>
                  <div className="font-medium">
                    {task.TaskType || 'Not set'}
                  </div>
                </div>
              </div>
              {task.description && (
                <p className="mt-3 text-sm text-gray-600 break-words">
                  {task.description}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderCall = (call: Activity) => {
    const isExpanded = expanded[call.id];
    return (
      <div
        key={call.id}
        className="border rounded-md bg-white p-4 w-full flex justify-between items-start shadow-sm"
      >
        <div className="w-full">
          <div
            className="cursor-pointer"
            onClick={() => toggleExpanded(call.id)}
          >
            <div className="flex items-center gap-1">
              <div className="flex items-center">
                {isExpanded ? (
                  <ChevronRight className="w-4 h-4 mr-1 text-[#6436e2] mt-0.5" />
                ) : (
                  <ChevronDown className="w-4 h-4 mr-1 text-[#6436e2] mt-0.5" />
                )}
                <span className="text-sm font-bold text-gray-900 mr-1">
                  Call
                </span>
                <span className="text-sm font-sm text-gray-900">
                  from {call.title}
                </span>
              </div>
            </div>

            {call.description && !isExpanded && (
              <div className="text-sm text-gray-500 mt-1 ml-5 line-clamp-1">
                {call.description.split('\n')[0]}
              </div>
            )}
          </div>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              isExpanded ? 'max-h-96' : 'max-h-0'
            }`}
          >
            <div className="pt-2 pl-5 space-y-3">
              <div className="text-sm text-gray-800 whitespace-pre-line">
                {call.description}
              </div>

              <div className="flex gap-4 pt-2">
                <div className="w-2/4 flex flex-col">
                  <label className="text-sm font-medium text-gray-700 pb-1">
                    Outcome <span className="text-red-500">*</span>
                  </label>
                  <select
                    className="border rounded-md px-2 py-2 text-sm"
                    value={callOutcomes[call.id] || ''}
                    onChange={(e) =>
                      setCallOutcomes({
                        ...callOutcomes,
                        [call.id]: e.target.value,
                      })
                    }
                  >
                    <option value="">Choose</option>
                    <option value="interested">Interested</option>
                    <option value="not_interested">Not Interested</option>
                    <option value="follow_up">Follow Up</option>
                    <option value="no_answer">No Answer</option>
                  </select>
                </div>

                <div className="w-1/4 flex flex-col">
                  <label className="text-sm font-medium text-gray-700 pb-1">
                    Duration <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="time"
                    className="border rounded-md px-2 py-2 text-sm"
                    value={callDurations[call.id] || ''}
                    onChange={(e) =>
                      setCallDurations({
                        ...callDurations,
                        [call.id]: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="text-xs text-gray-600 whitespace-nowrap ml-2">
          {formatDateTimeDisplay(call.date)}
        </div>
      </div>
    );
  };

  const renderEmail = (email: Activity) => {
    const isExpanded = expanded[email.id];
    return (
      <div
        key={email.id}
        className="border rounded-md bg-white p-4 w-full shadow-sm"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start gap-2 w-full">
          <div className="flex-grow w-full sm:w-auto">
            <div
              className="cursor-pointer"
              onClick={() => toggleExpanded(email.id)}
            >
              <div className="flex items-center gap-1">
                {isExpanded ? (
                  <ChevronRight className="h-4 w-4 flex-shrink-0 text-[#6436e2] mt-0.5" />
                ) : (
                  <ChevronDown className="h-4 w-4 flex-shrink-0 text-[#6436e2] mt-0.5" />
                )}
                <span className="font-bold text-gray-900">Email Tracking</span>
              </div>
            </div>
            {!isExpanded && email.description && (
              <div className="line-clamp-1 pl-6 pt-1 text-sm text-gray-600">
                {email.description.split('\n')[0]}
              </div>
            )}
          </div>
          <div className="flex-shrink-0 self-start whitespace-nowrap text-xs text-gray-500 sm:ml-4 sm:self-auto">
            {email.date}
          </div>
        </div>
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isExpanded ? 'max-h-[1500px] mt-2' : 'max-h-0'
          }`}
        >
          <div className="pl-6 pt-3">
            {email.recipients && (
              <div className="mb-4 text-sm text-gray-600">
                To {email.recipients}
              </div>
            )}
            <div className="space-y-4">
              {email.description?.split('\n').map((line, index) => (
                <p key={index} className="break-words text-sm text-gray-800">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderMeeting = (meeting: Activity) => {
    const isExpanded = expanded[meeting.id];
    return (
      <div
        key={meeting.id}
        className="border rounded-md bg-white px-4 py-3 w-full shadow-sm"
      >
        <div className="w-full">
          <div
            className="cursor-pointer"
            onClick={() => toggleExpanded(meeting.id)}
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex items-start gap-1 min-w-0">
                {isExpanded ? (
                  <ChevronRight className="w-4 h-4 text-[#6436e2] flex-shrink-0 mt-0.5" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#6436e2] flex-shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p className="text-sm text-gray-900 truncate">
                    <span className="font-bold">Meeting </span>
                    <span className="font-bold">{meeting.title}</span>
                  </p>
                  {!isExpanded && meeting.description && (
                    <p className="text-sm text-gray-500 truncate mt-1">
                      {meeting.description}
                    </p>
                  )}
                </div>
              </div>
              <div className="text-xs text-gray-500 whitespace-nowrap flex-shrink-0">
                {formatDateTimeDisplay(meeting.date)}
              </div>
            </div>
          </div>
          <div
            className={`overflow-hidden transition-all duration-300 ${
              isExpanded ? 'max-h-[500px]' : 'max-h-0'
            }`}
          >
            <div className="pt-3 pl-7 space-y-3">
              {meeting.organizer && (
                <p className="text-sm text-gray-600">
                  Organized by{' '}
                  <span className="font-medium text-gray-800">
                    {meeting.organizer}
                  </span>
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#ebf1f5] p-3 rounded-md text-sm">
                <div>
                  <span className="text-gray-500 block mb-1">Date & Time</span>
                  <div className="text-gray-800 font-medium">
                    {formatDateTimeDisplay(meeting.date)}
                  </div>
                </div>
                <div>
                  <span className="text-gray-500 block mb-1">Duration</span>
                  <div className="text-gray-800 font-medium">
                    {meeting.duration || 'N/A'}
                  </div>
                </div>
                <div>
                  <span className="text-gray-500 block mb-1">Attendees</span>
                  <div className="text-gray-800 font-medium">
                    {meeting.attendees?.length || 0}
                  </div>
                </div>
              </div>
              {meeting.description && (
                <p className="text-sm text-gray-600">{meeting.description}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderNote = (note: Activity) => {
    const isExpanded = expanded[note.id];
    return (
      <div
        key={note.id}
        className="border rounded-md bg-white p-4 flex justify-between items-start shadow-sm"
      >
        <div className="w-full">
          <div
            className="cursor-pointer"
            onClick={() => toggleExpanded(note.id)}
          >
            <div className="flex items-center gap-1">
              {isExpanded ? (
                <ChevronRight className="w-4 h-4 mr-1 text-[#6436e2] mt-0.5" />
              ) : (
                <ChevronDown className="w-4 h-4 mr-1 text-[#6436e2] mt-0.5" />
              )}
              <span className="text-sm font-medium text-gray-900">Note</span>
              {note.sender && (
                <span className="text-sm text-gray-700">by {note.sender}</span>
              )}
            </div>
            {!isExpanded && note.description && (
              <div className="text-sm text-gray-600 mt-1 ml-5 line-clamp-1">
                {note.description.split('\n')[0]}
              </div>
            )}
          </div>
          {isExpanded && (
            <div className="pt-1 pl-5 space-y-1">
              {note.description?.split('\n').map((line, index) => (
                <p key={index} className="text-sm text-gray-800 break-words">
                  {line || <br />}
                </p>
              ))}
            </div>
          )}
        </div>
        <div className="text-xs text-gray-600 whitespace-nowrap mt-1">
          {note.date}
        </div>
      </div>
    );
  };

  const renderByType = (activity: Activity) => {
    switch (activity.type) {
      case 'task':
        return renderTask(activity);
      case 'call':
        return renderCall(activity);
      case 'email':
        return renderEmail(activity);
      case 'meeting':
        return renderMeeting(activity);
      case 'note':
        return renderNote(activity);
      default:
        return null;
    }
  };

  const renderSection = (title: string, acts: Activity[]) => {
    if (acts.length === 0) return null;

    if (title.toLowerCase() === 'past') {
      const grouped = groupByMonthYear(acts);
      return (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
          {Object.entries(grouped).map(([monthYear, items]) => (
            <div key={monthYear}>
              <h4 className="text-sm font-medium text-gray-700 mb-3">
                {monthYear}
              </h4>
              <div className="space-y-4">{items.map(renderByType)}</div>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
        <div className="space-y-4">{acts.map(renderByType)}</div>
      </div>
    );
  };

  return (
    <UniformTabContainer title="">
      {renderSection('Upcoming', upcoming)}
      {renderSection('Today', today)}
      {renderSection('', past)}
    </UniformTabContainer>
  );
};
