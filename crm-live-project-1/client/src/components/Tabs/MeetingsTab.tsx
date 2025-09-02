import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { Activity } from '../../types/types';
import { UniformTabContainer } from './UniformTabContainer';
import Button from '../Shared/button/Button';
import {
  formatDateTimeDisplay,
  groupAndSortByMonth,
} from '../../utils/helper/dateUtils.ts';

interface MeetingsTabProps {
  activities: Activity[];
  onCreateMeeting: () => void;
}

export const MeetingsTab: React.FC<MeetingsTabProps> = ({
  activities,
  onCreateMeeting,
}) => {
  const [expandedMeeting, setExpandedMeeting] = useState<string | null>(null);
  const meetings = activities.filter((a) => a.type === 'meeting');
  const groupedMeetings = useMemo(
    () => groupAndSortByMonth(meetings, 'Unscheduled'),
    [meetings],
  );

  const toggleMeeting = (id: string) => {
    setExpandedMeeting(expandedMeeting === id ? null : id);
  };

  return (
    <UniformTabContainer
      title="Meetings"
      headerAction={
        <Button onClick={onCreateMeeting} className="py-1">
          Create Meeting
        </Button>
      }
      scrollHeight="max-h-[446px]"
    >
      {meetings.length === 0 ? (
        <p className="text-gray-600 text-sm w-full">
          No meetings available for this lead.
        </p>
      ) : (
        Object.entries(groupedMeetings).map(([monthYear, meetingsInMonth]) => (
          <div key={monthYear} className="mb-8 w-full">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">
              {monthYear}
            </h4>
            <div className="space-y-4">
              {meetingsInMonth.map((meeting) => {
                const isExpanded = expandedMeeting === meeting.id;
                return (
                  <div
                    key={meeting.id}
                    className="border rounded-md bg-white px-4 py-2 w-full shadow-sm"
                  >
                    <div className="w-full">
                      <div
                        className="cursor-pointer"
                        onClick={() => toggleMeeting(meeting.id)}
                      >
                        <div className="flex justify-between items-start gap-4">
                          {/* Left Side: Icon, Title, and Description Snippet */}
                          <div className="flex items-start gap-1 min-w-0">
                            {/* Icon logic now matches the image for collapsed state */}
                            {isExpanded ? (
                              <ChevronRight className="w-4 h-4 text-[#6436e2] flex-shrink-0 mt-0.5" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-[#6436e2] flex-shrink-0 mt-0.5" />
                            )}
                            <div className="min-w-0">
                              <p className="text-sm text-gray-900 truncate">
                                <span className="font-bold">Meeting </span>
                                <span className="font-normal">
                                  {meeting.title}
                                </span>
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

                      {/* Expandable Content Section */}
                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          isExpanded ? 'max-h-[500px]' : 'max-h-0'
                        }`}
                      >
                        <div className="pt-2 pl-1 space-y-3">
                          {meeting.organizer && (
                            <p className="text-sm text-gray-500">
                              Organized by{' '}
                              <span className="font-sm text-gray-500">
                                {meeting.organizer}
                              </span>
                            </p>
                          )}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#ebf1f5] p-3 rounded-md text-sm">
                            <div>
                              <span className="text-gray-500 block mb-1">
                                Date & Time
                              </span>
                              <div className="text-gray-800 font-medium">
                                {formatDateTimeDisplay(meeting.date)}
                              </div>
                            </div>
                            <div>
                              <span className="text-gray-500 block mb-1">
                                Duration
                              </span>
                              <div className="text-gray-800 font-medium">
                                {meeting.duration || 'N/A'}
                              </div>
                            </div>
                            <div>
                              <span className="text-gray-500 block mb-1">
                                Attendees
                              </span>
                              <div className="text-gray-800 font-medium">
                                {meeting.attendees?.length || 0}
                              </div>
                            </div>
                          </div>
                          {meeting.description && (
                            <p className="text-sm text-gray-600">
                              {meeting.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))
      )}
    </UniformTabContainer>
  );
};
