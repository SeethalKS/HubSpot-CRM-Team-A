import React, { useRef, useState } from 'react';
import { ChevronDown, Bot } from 'lucide-react';
import { uploadAttachment } from '../../../utils/api/DealService/dealService';

interface SidebarInfoProps {
  title?: string;
  summary?: string;
  attachmentNote?: string;
  attachments?: {
    id: number;
    filename: string;
    url?: string;
    uploadedAt?: string;
  }[];
  Id: string;
  onAddAttachment?: (file: {
    id: number;
    filename: string;
    url: string;
    uploadedAt?: string;
  }) => void;
  onDeleteAttachment?: (id: number) => void;
  className?: string;
}

const SidebarInfo: React.FC<SidebarInfoProps> = ({
  title = '',
  summary = 'There are no activities associated with this lead and further details are needed to provide a comprehensive summary.',
  attachmentNote = 'See the files attached to your activities or uploaded to this record.',
  attachments = [],
  Id,
  onAddAttachment,
  onDeleteAttachment,
  className = '',
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isExpanded, setIsExpanded] = useState(true);

  const handleAttachment = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      console.log('upload id', Id);

      const uploadedResponse = await uploadAttachment(Id, file);

      // If backend sends array, pick first item
      const uploadedFile = Array.isArray(uploadedResponse)
        ? uploadedResponse[0]
        : uploadedResponse;

      // Call the parent handler
      onAddAttachment?.(uploadedFile);
    } catch (error) {
      console.error('Upload failed:', error);
    }
  };
  const handleOpenAttachment = (url: string) => {
    console.log('url', url);

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className={`w-full space-y-6 ${className}`}>
      {/* Summary */}
      <div className="bg-gray-100 border border-indigo-600 rounded-lg px-4 py-3">
        <div className="flex items-center gap-2 mb-2">
          <Bot className="size-4 text-indigo-600 cursor-pointer" />
          <p className="text-sm text-indigo-600 font-semibold m-0">{title}</p>
        </div>
        <p className="text-sm text-gray-500">{summary}</p>
      </div>

      {/* Attachments */}
      <div className="px-1">
        <div className="flex items-center justify-between">
          <div
            className="flex items-center cursor-pointer"
            onClick={toggleExpand}
          >
            <ChevronDown
              className={`mr-1 text-indigo-600 size-4 transition-transform duration-300 ${
                isExpanded ? 'rotate-0' : '-rotate-90'
              }`}
            />
            <span className="text-sm font-semibold text-gray-800">
              Attachments
            </span>
          </div>

          <button
            className="text-sm text-indigo-600 underline"
            onClick={(e) => {
              e.stopPropagation();
              handleAttachment();
            }}
          >
            + Add
          </button>
          <input
            ref={fileInputRef}
            type="file"
            hidden
            onChange={handleFileChange}
          />
        </div>

        <p className="text-sm text-gray-500 mt-1">{attachmentNote}</p>

        {isExpanded && attachments?.length > 0 && (
          <div className="mt-2 space-y-2">
            <p className="text-sm text-gray-500 font-semibold">
              Recently uploaded
            </p>

            {attachments.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between bg-gray-100 px-2 py-2 rounded-md"
              >
                <div
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() => file.url && handleOpenAttachment(file.url)}
                >
                  <div className="w-11 h-12 bg-gray-300 rounded-md" />
                  <div>
                    <p className="text-sm text-gray-800">{file.filename}</p>
                    <p className="text-xs text-gray-500">
                      {file.uploadedAt
                        ? new Date(file.uploadedAt).toLocaleString()
                        : new Date().toLocaleString()}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (file.id) {
                      onDeleteAttachment?.(file.id);
                    }
                  }}
                  className="text-gray-500 hover:text-red-500 text-sm font-bold"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SidebarInfo;
