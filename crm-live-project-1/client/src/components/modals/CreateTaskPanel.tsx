import React from 'react';
import { TaskFields } from '../../types/types';
import { NotePad } from '../Shared/Notepad/NotePad';
import Button from '../Shared/button/Button';
import { useSortedUsers } from '../../hooks/useSortedUser';
import DropDown from '../Shared/DropDown/DropDown';

interface Props {
  fields: TaskFields;
  onChange: (fields: TaskFields) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  errors: Partial<Record<keyof TaskFields, string>>;
}

export const CreateTaskPanel: React.FC<Props> = ({
  fields,
  onChange,
  onClose,
  onSubmit,
  errors,
}) => {
  const { users, isLoading: isLoadingUsers } = useSortedUsers();
  const userOptions = users.map((user) => ({
    value: String(user.id), // The value must be a string for the DropDown
    label: user.name,
  }));

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-30 z-40"
        onClick={onClose}
      />
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-lg z-50 flex flex-col">
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <h2 className="text-lg font-semibold">Create Task</h2>
          <button
            className="text-gray-500 hover:text-gray-700 text-2xl"
            onClick={onClose}
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        <form
          className="flex-1 flex flex-col px-6 pt-6 space-y-4"
          onSubmit={onSubmit}
        >
          {/* Task Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Task Name <span className="text-red-500">*</span>
            </label>
            <input
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-sm
      ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
    `}
              placeholder="Enter"
              value={fields.name}
              onChange={(e) => onChange({ ...fields, name: e.target.value })}
              required
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* Due Date and Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-sm
        ${errors.dueDate ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
      `}
                value={fields.dueDate}
                onChange={(e) =>
                  onChange({ ...fields, dueDate: e.target.value })
                }
                required
              />
              {errors.dueDate && (
                <p className="text-red-500 text-xs mt-1">{errors.dueDate}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-sm
        ${errors.dueTime ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
      `}
                value={fields.dueTime}
                onChange={(e) =>
                  onChange({ ...fields, dueTime: e.target.value })
                }
                required
              />
              {errors.dueTime && (
                <p className="text-red-500 text-xs mt-1">{errors.dueTime}</p>
              )}
            </div>
          </div>

          {/* Task Type & Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Task Type <span className="text-red-500">*</span>
              </label>
              <select
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-sm
        ${errors.type ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
      `}
                value={fields.type}
                onChange={(e) => onChange({ ...fields, type: e.target.value })}
                required
              >
                <option value="">Choose</option>
                <option value="To-Do">To-Do</option>
                <option value="Follow-Up">Follow-Up</option>
              </select>
              {errors.type && (
                <p className="text-red-500 text-xs mt-1">{errors.type}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Priority <span className="text-red-500">*</span>
              </label>
              <select
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-sm
        ${errors.priority ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
      `}
                value={fields.priority}
                onChange={(e) =>
                  onChange({ ...fields, priority: e.target.value })
                }
                required
              >
                <option value="">Choose</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
              {errors.priority && (
                <p className="text-red-500 text-xs mt-1">{errors.priority}</p>
              )}
            </div>
          </div>

          {/* Assigned To */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Assigned to <span className="text-red-500">*</span>
            </label>
            {/* 3. Replace the <select> with your <DropDown> component */}
            <DropDown
              id="assignee"
              label={isLoadingUsers ? 'Loading users...' : 'Choose'}
              options={userOptions}
              // The DropDown expects a string, so we convert the state (a number)
              // We also handle the unselected state (0) by passing an empty string
              value={fields.assignee === 0 ? '' : String(fields.assignee)}
              onChange={(e) =>
                // Convert the string value from the event back to a number
                onChange({ ...fields, assignee: Number(e.target.value) })
              }
              // Add a subtle style change when nothing is selected
              className={`${
                errors.assignee
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300'
              } w-full px-3 py-2 rounded-md focus:outline-none focus:ring-2 text-sm`}
            />
            {errors.assignee && (
              <p className="text-red-500 text-xs mt-1">{errors.assignee}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Note <span className="text-red-500">*</span>
            </label>
            <div
              className={`rounded-md border ${errors.note ? 'border-red-500' : 'border-gray-300'} focus-within:ring-2 focus-within:ring-blue-500`}
            >
              <NotePad
                value={fields.note}
                onChange={(val) => onChange({ ...fields, note: val })}
              />
            </div>
            {errors.note && (
              <p className="text-red-500 text-xs mt-1">{errors.note}</p>
            )}
          </div>
        </form>
        <div className="flex justify-end  space-x-3 p-4">
          <Button className="flex-1" onClick={onSubmit}>
            Save
          </Button>

          <Button variant="whitebg" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </>
  );
};
