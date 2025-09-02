import React from 'react';
import { CallFields } from '../../types/types';
import { NotePad } from '../Shared/Notepad/NotePad'; // Your custom NotePad component
import Button from '../Shared/button/Button';

interface Props {
  fields: CallFields;
  onChange: (fields: CallFields) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  errors: Partial<Record<keyof CallFields, string>>;
}

export const LogCallPanel: React.FC<Props> = ({
  fields,
  onChange,
  onClose,
  onSubmit,
  errors,
}) => (
  <>
    <div
      className="fixed inset-0 bg-black bg-opacity-30 z-40"
      onClick={onClose}
    />
    <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-lg z-50 flex flex-col">
      <div className="flex items-center justify-between p-6 border-b">
        <h2 className="text-lg font-semibold">Log Call</h2>
        <button
          className="text-gray-500 hover:text-gray-700 text-2xl"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
      </div>
      <form className="flex-1 flex flex-col p-6 space-y-4" onSubmit={onSubmit}>
        {/* Connected */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Connected <span className="text-red-500">*</span>
          </label>
          <input
            className="w-full px-3 py-2 border border-gray-300 bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium text-gray-700"
            placeholder="Jane Cooper"
            value={fields.connected}
            onChange={(e) => onChange({ ...fields, connected: e.target.value })}
            required
          />
        </div>

        {/* Call Outcome */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Call Outcome <span className="text-red-500">*</span>
          </label>
          <select
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-sm
      ${errors.outcome ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
    `}
            value={fields.outcome}
            onChange={(e) => onChange({ ...fields, outcome: e.target.value })}
            required
          >
            <option value="">Choose</option>
            <option value="interested">Interested</option>
            <option value="not_interested">Not Interested</option>
            <option value="follow_up">Follow Up</option>
            <option value="no_answer">No Answer</option>
          </select>
          {errors.outcome && (
            <p className="text-red-500 text-xs mt-1">{errors.outcome}</p>
          )}
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date <span className="text-red-500">*</span>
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
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Time <span className="text-red-500">*</span>
            </label>
            <input
              type="time"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 text-sm
        ${errors.time ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}
      `}
              value={fields.time}
              onChange={(e) => onChange({ ...fields, time: e.target.value })}
              required
            />
            {errors.time && (
              <p className="text-red-500 text-xs mt-1">{errors.time}</p>
            )}
          </div>
        </div>

        {/* Note - Using NotePad */}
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
      {/* Footer Buttons */}
      <div className="flex justify-end space-x-3 p-4">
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
