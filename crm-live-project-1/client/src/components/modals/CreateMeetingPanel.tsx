import React, { useEffect, useState } from 'react';
import { MeetingFields } from '../../types/types';
import { NotePad } from '../Shared/Notepad/NotePad';
import Button from '../Shared/button/Button';
import { AllUsers, Users } from '../../utils/api/auth';
import AttendeesSelect from '../Shared/DropDown/AttendeesSelect';

interface Props {
  fields: MeetingFields;
  onChange: (fields: MeetingFields) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  errors: Partial<Record<keyof MeetingFields, string>>;
}

export const CreateMeetingPanel: React.FC<Props> = ({
  fields,
  onChange,
  onClose,
  onSubmit,
  errors,
}) => {
  const [userList, setUserList] = useState<Users[]>([]);

  // 2. Fetch users when the component first renders
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const users = await AllUsers();
        setUserList(users);
      } catch (error) {
        console.error('Failed to fetch users:', error);
      }
    };

    fetchUsers();
  }, []);
  return (
    <>
      {/* Backdrop: Remains the same, covers the full screen */}
      <div
        className="fixed inset-0 bg-black bg-opacity-30 z-40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Responsive Wrapper: Centers content on mobile, aligns to the right on larger screens */}
      <div className="fixed inset-0 z-50 flex justify-center items-center p-4 sm:p-0 sm:justify-end">
        {/* Panel: Styles adapt based on screen size */}
        <div className="relative w-full max-w-md bg-white shadow-xl rounded-lg flex flex-col max-h-[95vh] sm:h-full sm:max-h-full sm:rounded-none">
          {/* Header: Fixed at the top */}
          <div className="flex items-center justify-between p-4 border-b shrink-0">
            <h2 className="text-lg font-semibold">Schedule Meeting</h2>
            <button
              className="text-gray-500 hover:text-gray-700 text-2xl"
              onClick={onClose}
              aria-label="Close"
            >
              &times;
            </button>
          </div>

          {/* Form: Becomes a scrollable area for content overflow */}
          <form
            className="flex-1 flex flex-col p-4 space-y-4 overflow-y-auto"
            onSubmit={onSubmit}
          >
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-sm
      ${errors.title ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
    `}
                placeholder="Meeting title"
                value={fields.title}
                onChange={(e) => onChange({ ...fields, title: e.target.value })}
                required
              />
              {errors.title && (
                <p className="text-red-500 text-xs mt-1">{errors.title}</p>
              )}
            </div>

            {/* Start Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-sm
      ${errors.date ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
    `}
                value={fields.date}
                onChange={(e) => onChange({ ...fields, date: e.target.value })}
                required
              />
              {errors.date && (
                <p className="text-red-500 text-xs mt-1">{errors.date}</p>
              )}
            </div>

            {/* Time Range */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Start Time <span className="text-red-500">*</span>
                </label>
                <input
                  type="time"
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-sm
        ${errors.startTime ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
      `}
                  value={fields.startTime}
                  onChange={(e) =>
                    onChange({ ...fields, startTime: e.target.value })
                  }
                  required
                />
                {errors.startTime && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.startTime}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  End Time <span className="text-red-500">*</span>
                </label>
                <input
                  type="time"
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-sm
        ${errors.endTime ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
      `}
                  value={fields.endTime}
                  onChange={(e) =>
                    onChange({ ...fields, endTime: e.target.value })
                  }
                  required
                />
                {errors.endTime && (
                  <p className="text-red-500 text-xs mt-1">{errors.endTime}</p>
                )}
              </div>
            </div>

            {/* Attendees */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Attendees <span className="text-red-500">*</span>
              </label>
              <AttendeesSelect
                users={userList}
                value={fields.attendees}
                onChange={(ids) => onChange({ ...fields, attendees: ids })}
                error={errors.attendees}
              />
              {errors.attendees && (
                <p className="text-red-500 text-xs mt-1">{errors.attendees}</p>
              )}
            </div>
            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location <span className="text-red-500">*</span>
              </label>
              <select
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-sm
      ${errors.title ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
    `}
                value={fields.location}
                onChange={(e) =>
                  onChange({ ...fields, location: e.target.value })
                }
                required
              >
                <option value="">Choose location</option>
                <option value="Conference Room A">Conference Room A</option>
                <option value="Conference Room B">Conference Room B</option>
                <option value="Virtual Meeting">Virtual Meeting</option>
              </select>
              {errors.location && (
                <p className="text-red-500 text-xs mt-1">{errors.location}</p>
              )}
            </div>

            {/* Reminder */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Reminder <span className="text-red-500">*</span>
              </label>
              <select
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-sm
      ${errors.title ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
    `}
                value={fields.reminder}
                onChange={(e) =>
                  onChange({ ...fields, reminder: e.target.value })
                }
                required
              >
                <option value="">Choose reminder</option>
                <option value="5 minutes">5 minutes before</option>
                <option value="10 minutes">10 minutes before</option>
                <option value="15 minutes">15 minutes before</option>
              </select>
              {errors.reminder && (
                <p className="text-red-500 text-xs mt-1">{errors.reminder}</p>
              )}
            </div>

            {/* Note */}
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

          {/* Footer: Fixed at the bottom */}
          <div className="flex justify-end space-x-3 p-4 border-t shrink-0">
            <Button className="flex-1" onClick={onSubmit}>
              Save
            </Button>
            <Button variant="whitebg" className="flex-1" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};
