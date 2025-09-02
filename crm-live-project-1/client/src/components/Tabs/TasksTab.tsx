import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Check } from 'lucide-react';
import { Activity } from '../../types/types';
import { UniformTabContainer } from './UniformTabContainer';
import Button from '../Shared/button/Button';
import {
  formatDateTimeDisplay,
  parseDate,
  groupAndSortByMonth,
} from '../../utils/helper/dateUtils.ts';

interface TasksTabProps {
  activities: Activity[];
  onCreateTask: () => void;
}

export const TasksTab: React.FC<TasksTabProps> = ({
  activities,
  onCreateTask,
}) => {
  const [expandedTask, setExpandedTask] = useState<string | null>(null);
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>(
    {},
  );

  const tasks = activities.filter((a) => a.type === 'task');

  const groupedTasks = useMemo(
    () => groupAndSortByMonth(tasks, 'Unscheduled'),
    [tasks],
  );

  const toggleTask = (id: string) => {
    setExpandedTask(expandedTask === id ? null : id);
  };

  const toggleCompletion = (id: string) => {
    setCompletedTasks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <UniformTabContainer
      title="Tasks"
      headerAction={
        <Button onClick={onCreateTask} className="py-1">
          Create Task
        </Button>
      }
    >
      {tasks.length === 0 ? (
        <p className="text-gray-600 text-sm w-full">
          No tasks available for this lead.
        </p>
      ) : (
        Object.entries(groupedTasks).map(([monthYear, tasksInMonth]) => (
          <div key={monthYear} className="mb-8 w-full">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">
              {monthYear}
            </h4>
            <div className="space-y-4 w-full">
              {tasksInMonth.map((task) => {
                const taskDate = parseDate(task.date);
                // Use the current time (Tuesday, August 12, 2025 at 9:11 AM IST) for the check
                const isOverdue = taskDate ? taskDate < new Date() : false;
                const isExpanded = expandedTask === task.id;
                const isCompleted = completedTasks[task.id];

                return (
                  <div
                    key={task.id}
                    className="border rounded-md bg-white p-4 w-full shadow-sm"
                  >
                    <div className="w-full">
                      {/* Main clickable header area */}
                      <div
                        className="cursor-pointer"
                        onClick={() => toggleTask(task.id)}
                      >
                        <div className="flex items-start gap-1">
                          {' '}
                          {/* Increased gap slightly for better spacing */}
                          {/* Expand/collapse chevron (LOGIC SWAPPED for better UX) */}
                          {isExpanded ? (
                            <ChevronRight className="w-4 h-4 text-[#6436e2] flex-shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[#6436e2] flex-shrink-0" />
                          )}
                          {/* Main content area */}
                          <div className="w-full min-w-0">
                            {' '}
                            {/* Allow this container to shrink */}
                            {/* Top row: Task Title and Date */}
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                              {/* Left: Task title with truncation */}
                              <div className="flex items-center space-x-1.5 min-w-0 mb-1 sm:mb-0">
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

                              {/* Right: Date info */}
                              <span
                                className={`text-xs whitespace-nowrap sm:ml-4 flex-shrink-0 ${
                                  isOverdue ? 'text-red-500' : 'text-gray-500'
                                }`}
                              >
                                {isOverdue && (
                                  <span className="font-semibold">
                                    Overdue:{' '}
                                  </span>
                                )}
                                {formatDateTimeDisplay(task.date)}
                              </span>
                            </div>
                            {/* Bottom row: Sub-task content */}
                            <div className="py-4 flex items-center gap-2">
                              <button
                                className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                                  isCompleted
                                    ? 'bg-indigo-600 border-indigo-600'
                                    : 'border-gray-600'
                                } hover:border-indigo-500 transition`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleCompletion(task.id);
                                }}
                              >
                                {isCompleted && (
                                  <Check className="w-3 h-3 text-white" />
                                )}
                              </button>
                              <span className="text-sm text-gray-600">
                                Prepare quote for{' '}
                                {task.ticketName ||
                                  task.dealName ||
                                  task.leadName ||
                                  task.companyName}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Expanded content */}
                      <div
                        className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-[500px]' : 'max-h-0'}`}
                      >
                        {/* Responsive Grid: 1 column on mobile, 3 on medium screens and up */}
                        <div className="pt-2 pl-2 pr-1">
                          {' '}
                          {/* Aligned with content above */}
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#ebf1f5] p-3 rounded-md text-sm text-gray-800">
                            <div>
                              <span className="text-gray-500 block mb-1">
                                Due Date & Time
                              </span>
                              <div className="font-medium">
                                {formatDateTimeDisplay(task.date)}
                              </div>
                            </div>
                            <div>
                              <span className="text-gray-500 block mb-1">
                                Priority
                              </span>
                              <div className="font-medium">
                                {task.priority || 'Not set'}
                              </div>
                            </div>
                            <div>
                              <span className="text-gray-500 block mb-1">
                                Type
                              </span>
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
              })}
            </div>
          </div>
        ))
      )}
    </UniformTabContainer>
  );
};
