import React from 'react';
import { EmailFields } from '../../types/types';
import { Paperclip, Image as ImageIcon, Trash2, Link } from 'lucide-react';
import { GoTriangleDown } from 'react-icons/go';

interface Props {
  fields: EmailFields;
  onChange: (fields: EmailFields) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const CreateEmailModal: React.FC<Props> = ({
  fields,
  onChange,
  onClose,
  onSubmit,
}) => {
  const [showCc, setShowCc] = React.useState(false);
  const [showBcc, setShowBcc] = React.useState(false);

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-40 z-40"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="w-full max-w-xl rounded-md overflow-hidden bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="bg-[#6436e2] text-white flex justify-between items-center px-4 py-3">
            <span className="font-semibold">New Email</span>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200"
            >
              ✕
            </button>
          </div>

          {/* Body */}
          <form
            onSubmit={onSubmit}
            className="flex flex-col px-4 py-4 space-y-4"
          >
            {/* Recipients row */}
            <div className="flex items-center gap-1 border-b-2 border-gray-200">
              {/* <input
                type="text"
                placeholder="From"
                value={fields.sender}
                onChange={(e) =>
                  onChange({ ...fields, sender: e.target.value })
                }
                className="flex-1 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              /> */}
              <input
                type="text"
                placeholder="To"
                value={fields.recipients}
                onChange={(e) =>
                  onChange({ ...fields, recipients: e.target.value })
                }
                className="flex-1 text-sm focus:ring-2 focus:ring-indigo-500 outline-none ml-0"
                required
              />
              <button
                type="button"
                className="text-sm text-gray-500"
                onClick={() => setShowCc(!showCc)}
              >
                Cc
              </button>
              <button
                type="button"
                className="text-sm text-gray-500"
                onClick={() => setShowBcc(!showBcc)}
              >
                Bcc
              </button>
            </div>

            {showCc && (
              <input
                type="text"
                placeholder="Cc"
                value={fields.cc}
                onChange={(e) => onChange({ ...fields, cc: e.target.value })}
                className="w-full text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            )}
            {showBcc && (
              <input
                type="text"
                placeholder="Bcc"
                value={fields.bcc}
                onChange={(e) => onChange({ ...fields, bcc: e.target.value })}
                className="w-full text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            )}

            {/* Subject */}
            <input
              type="text"
              placeholder="Subject"
              value={fields.subject}
              onChange={(e) => onChange({ ...fields, subject: e.target.value })}
              className="w-full border-b border-gray-300 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />

            {/* Body */}
            <textarea
              placeholder="Body Text"
              value={fields.body}
              onChange={(e) => onChange({ ...fields, body: e.target.value })}
              className="w-full rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none min-h-[150px]"
              required
            />

            {/* Bottom bar */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-3 mt-4">
              {/* Left section: Send + icons */}
              <div className="flex items-center gap-4">
                {/* Send button */}
                <button
                  type="submit"
                  className="bg-indigo-600 text-white px-4 py-1 rounded shadow flex items-center gap-1 text-sm"
                >
                  Send
                  <GoTriangleDown className="text-xs mt-[1px]" />
                </button>

                {/* Left icons */}
                <div className="flex items-center gap-3 text-gray-500">
                  <Paperclip className="w-4 h-4 cursor-pointer" />
                  <Link className="w-4 h-4 cursor-pointer" />
                  <ImageIcon className="w-4 h-4 cursor-pointer" />
                </div>
              </div>

              {/* Right-aligned delete icon */}
              <Trash2
                className="w-4 h-4 text-gray-500 cursor-pointer"
                onClick={() => console.log('Delete draft')}
              />
            </div>
          </form>
        </div>
      </div>
    </>
  );
};
