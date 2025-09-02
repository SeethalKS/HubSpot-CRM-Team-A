import React, { useMemo, useState } from 'react';
import { Activity } from '../../types/types';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { UniformTabContainer } from './UniformTabContainer';
import Button from '../Shared/button/Button';
import {
  formatDateTimeDisplay,
  groupAndSortByMonth,
} from '../../utils/helper/dateUtils.ts';

interface EmailsTabProps {
  activities: Activity[];
  onCreateEmail: () => void;
}

export const EmailsTab: React.FC<EmailsTabProps> = ({
  activities,
  onCreateEmail,
}) => {
  const [expandedEmail, setExpandedEmail] = useState<string | null>(null);
  const emails = activities.filter((a) => a.type === 'email');

  const groupedEmails = useMemo(() => {
    const emailsWithDateProp = emails.map((email) => ({
      ...email,
      date: email.createdAt, // Create the 'date' property from 'createdAt'
    }));
    return groupAndSortByMonth(emailsWithDateProp, 'Uncategorized');
  }, [emails]);
  const toggleEmail = (id: string) => {
    setExpandedEmail(expandedEmail === id ? null : id);
  };

  return (
    <UniformTabContainer
      title="Emails"
      headerAction={
        <Button onClick={onCreateEmail} className="py-1">
          New Email
        </Button>
      }
      scrollHeight="max-h-[451px]"
    >
      {emails.length === 0 ? (
        <p className="text-gray-600 text-sm w-full">
          No emails available for this lead.
        </p>
      ) : (
        Object.entries(groupedEmails).map(([monthYear, emailsInMonth]) => (
          <div key={monthYear} className="mb-8 w-full">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">
              {monthYear}
            </h4>
            <div className="space-y-4 w-full">
              {emailsInMonth.map((email) => (
                <div
                  key={email.id}
                  className="border rounded-md bg-white p-4 w-full shadow-sm"
                >
                  {/* Main container for header and date, responsive layout */}
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-2 w-full">
                    {/* Left side: Clickable area and collapsed preview */}
                    <div className="flex-grow w-full sm:w-auto">
                      {/* --- CLICKABLE HEADER --- */}
                      <div
                        className="cursor-pointer"
                        onClick={() => toggleEmail(email.id)}
                      >
                        <div className="flex items-center gap-1">
                          {expandedEmail === email.id ? (
                            <ChevronDown className="h-4 w-4 flex-shrink-0 text-gray-600" />
                          ) : (
                            <ChevronRight className="h-4 w-4 flex-shrink-0 text-purple-700" />
                          )}
                          <span className="font-medium text-gray-900">
                            Logged Email - Hello There
                          </span>
                          {email.sender && (
                            <span className="text-sm text-gray-800">
                              by {email.sender}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* --- COLLAPSED PREVIEW --- */}
                      {/* Shows only when this specific email is collapsed */}
                      {expandedEmail !== email.id && email.description && (
                        <div className="line-clamp-1 pl-6 pt-1 text-sm text-gray-500">
                          {email.description.split('\n')[0]}
                        </div>
                      )}
                    </div>

                    {/* Right side: Date, adapts to screen size */}
                    <div className="flex-shrink-0 self-start whitespace-nowrap text-xs text-gray-500 sm:ml-4 sm:self-auto">
                      {formatDateTimeDisplay(email.createdAt)}
                    </div>
                  </div>

                  {/* --- EXPANDED CONTENT --- */}
                  {/* This entire block appears on expand with a smooth transition */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      expandedEmail === email.id
                        ? 'max-h-[1500px] mt-2'
                        : 'max-h-0'
                    }`}
                  >
                    <div className="pl-6 pt-3">
                      {/* Recipient info, shown only when expanded */}
                      {email.recipients && (
                        <div className="mb-4 text-sm text-gray-500">
                          To {email.recipients}
                        </div>
                      )}

                      {/* Full email body, with spacing between paragraphs */}
                      <div className="space-y-4">
                        {email.description?.split('\n').map((line, index) => (
                          <p
                            key={index}
                            className="break-words text-sm text-gray-500"
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </UniformTabContainer>
  );
};
