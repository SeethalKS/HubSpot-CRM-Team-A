import React, { useMemo, useState } from 'react';
import { Activity } from '../../types/types';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { UniformTabContainer } from './UniformTabContainer';
import Button from '../Shared/button/Button';
import {
  formatDateTimeDisplay,
  groupAndSortByMonth,
} from '../../utils/helper/dateUtils.ts';

interface CallsTabProps {
  activities: Activity[];
  onLogCall: () => void;
}

export const CallsTab: React.FC<CallsTabProps> = ({
  activities,
  onLogCall,
}) => {
  const [expandedCall, setExpandedCall] = useState<string | null>(null);
  const [callOutcomes, setCallOutcomes] = useState<{ [key: string]: string }>(
    {},
  );
  const [callDurations, setCallDurations] = useState<{ [key: string]: string }>(
    {},
  );

  const calls = activities.filter((a) => a.type === 'call');

  const groupedCalls = useMemo(() => groupAndSortByMonth(calls), [calls]);

  const toggleCall = (id: string) => {
    setExpandedCall(expandedCall === id ? null : id);
  };

  const getFirstLine = (text: string) => {
    return text.split('\n')[0] || '';
  };

  const handleOutcomeChange = (id: string, value: string) => {
    setCallOutcomes((prev) => ({ ...prev, [id]: value }));
  };

  const handleDurationChange = (id: string, value: string) => {
    setCallDurations((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <UniformTabContainer
      title="Calls"
      headerAction={
        <Button onClick={onLogCall} className="py-1">
          Make a Phone Call
        </Button>
      }
      scrollHeight="max-h-[446px]"
    >
      {calls.length === 0 ? (
        <p className="text-gray-600 text-sm w-full">
          No calls available for this lead.
        </p>
      ) : (
        Object.entries(groupedCalls).map(([monthYear, callsInMonth]) => (
          <div key={monthYear} className="mb-8 w-full">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">
              {monthYear}
            </h4>
            <div className="space-y-4 w-full">
              {callsInMonth.map((call) => (
                <div
                  key={call.id}
                  className="border rounded-md bg-white p-4 w-full flex justify-between items-start shadow-sm"
                >
                  <div className="w-full">
                    <div
                      className="cursor-pointer"
                      onClick={() => toggleCall(call.id)}
                    >
                      <div className="flex items-center gap-2">
                        <div className="flex items-center">
                          {expandedCall === call.id ? (
                            <ChevronRight className="w-4 h-4 mr-1 text-[#6436e2]" />
                          ) : (
                            <ChevronDown className="w-4 h-4 mr-1 text-[#6436e2]" />
                          )}
                          <span className="text-sm font-bold text-gray-900 mr-1">
                            Call
                          </span>
                          <span className="text-sm text-gray-800">
                            from {call.title}
                          </span>
                        </div>
                      </div>

                      {call.description && !expandedCall && (
                        <div className="text-sm text-gray-500 mt-1 ml-5 line-clamp-1">
                          {getFirstLine(call.description)}
                        </div>
                      )}
                    </div>

                    {/* Expanded Details */}
                    {call.description && (
                      <div
                        className={`overflow-hidden transition-all duration-200 ${
                          expandedCall === call.id ? 'max-h-96' : 'max-h-0'
                        }`}
                      >
                        <div className="pt-1 pl-2 space-y-3">
                          <div className="text-sm text-gray-500 whitespace-pre-line">
                            {call.description}
                          </div>

                          {/* Outcome and Duration Fields */}
                          <div className="flex gap-1 pt-2">
                            <div className="w-2/4 flex flex-col">
                              <label className="text-sm font-medium text-gray-700 pb-1">
                                Outcome <span className="text-red-500">*</span>
                              </label>
                              <select
                                className="border rounded-md px-2 py-2 text-sm"
                                value={callOutcomes[call.id] || ''}
                                onChange={(e) =>
                                  handleOutcomeChange(call.id, e.target.value)
                                }
                              >
                                <option value="">Choose</option>
                                <option value="interested">Interested</option>
                                <option value="not_interested">
                                  Not Interested
                                </option>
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
                                  handleDurationChange(call.id, e.target.value)
                                }
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="text-xs text-gray-600 whitespace-nowrap ml-2">
                    {formatDateTimeDisplay(call.date)}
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
