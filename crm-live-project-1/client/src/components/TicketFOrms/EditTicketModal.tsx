import React, { useState, useEffect } from 'react';
import { X, ChevronDown } from 'lucide-react';
import Button from '../Shared/button/Button';
import {
  Ticket,
  TicketStatus,
  TicketPriority,
  TicketSource,
} from '../../types/index';
import { useSortedUsers } from '../../hooks/useSortedUser';
import { toast } from 'react-toastify';

interface FormData {
  ticketName: string;
  description: string;
  ticketStatus: TicketStatus;
  source: TicketSource;
  priority: TicketPriority;
  ticketOwner: string;
  ownerId: string;
}

interface EditTicketModalProps {
  ticket: Ticket;
  onSave: (updatedTicket: Ticket) => Promise<void> | void;
  onClose: () => void;
  isOpen: boolean;
}

const EditTicketModal: React.FC<EditTicketModalProps> = ({
  ticket,
  onSave,
  onClose,
  isOpen,
}) => {
  const { users, isLoading: usersLoading } = useSortedUsers();
  const [formData, setFormData] = useState<FormData>({
    ticketName: '',
    description: '',
    ticketStatus: 'New',
    source: 'Chat',
    priority: 'Medium',
    ticketOwner: '',
    ownerId: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});

  const ownerOptions = users
    .filter((user) => user.id != null && user.name != null)
    .map((user) => ({
      value: user.id.toString(),
      label: user.name,
    }));

  const isTicketStatus = (status: string): status is TicketStatus => {
    return ['New', 'Waiting on contact', 'Waiting on us', 'Closed'].includes(
      status,
    );
  };

  const isTicketPriority = (priority: string): priority is TicketPriority => {
    return ['Low', 'Medium', 'High', 'Critical'].includes(priority);
  };

  const isTicketSource = (source: string): source is TicketSource => {
    return ['Chat', 'Email', 'Phone'].includes(source);
  };

  useEffect(() => {
    if (ticket) {
      setFormData({
        ticketName: ticket.name,
        description: ticket.description,
        ticketStatus: ticket.status,
        source: ticket.source,
        priority: ticket.priority,
        ticketOwner: ticket.owner?.name || '',
        ownerId:
          ticket.ownerId?.toString() || ticket.owner?.id?.toString() || '',
      });
    }
  }, [ticket]);

  const handleFieldChange = <K extends keyof FormData>(
    field: K,
    value: FormData[K],
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setValidationErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validateForm = (data: FormData): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (!data.ticketName.trim()) errors.ticketName = 'Ticket name is required.';
    if (!data.ticketStatus) errors.ticketStatus = 'Status is required.';
    if (!data.source) errors.source = 'Source is required.';
    if (!data.priority) errors.priority = 'Priority is required.';
    if (!data.ownerId) errors.ownerId = 'Owner must be selected.';
    return errors;
  };

  const handleSubmit = async () => {
    if (!ticket) return;

    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      const selectedUser = users.find(
        (user) => user.id.toString() === formData.ownerId,
      );

      const updatedTicket: Ticket = {
        ...ticket,
        name: formData.ticketName,
        description: formData.description,
        status: formData.ticketStatus,
        source: formData.source,
        priority: formData.priority,
        ownerId: parseInt(formData.ownerId) || ticket.ownerId,
        owner: selectedUser
          ? {
              id:
                typeof selectedUser.id === 'number'
                  ? selectedUser.id
                  : parseInt(selectedUser.id),
              name: selectedUser.name,
            }
          : ticket.owner,
      };

      await onSave(updatedTicket);
      toast.success('Ticket updated successfully!');
      onClose();
    } catch (error) {
      console.error('Error updating ticket:', error);
      toast.error('Failed to update ticket. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen || !ticket) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black bg-opacity-50">
      <div className="bg-white w-full max-w-md h-full shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Edit Ticket</h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close modal"
            disabled={isSubmitting}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <div className="p-5 space-y-4 flex-1 overflow-auto">
          {/* Ticket Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ticket Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.ticketName}
              onChange={(e) => handleFieldChange('ticketName', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              disabled={isSubmitting}
            />
            {validationErrors.ticketName && (
              <p className="text-red-500 text-xs mt-1">
                {validationErrors.ticketName}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) => handleFieldChange('description', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm resize-none"
              disabled={isSubmitting}
            />
          </div>

          {/* Ticket Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.ticketStatus}
              onChange={(e) =>
                isTicketStatus(e.target.value) &&
                handleFieldChange('ticketStatus', e.target.value)
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              disabled={isSubmitting}
            >
              {(
                [
                  'New',
                  'Waiting on contact',
                  'Waiting on us',
                  'Closed',
                ] as TicketStatus[]
              ).map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            {validationErrors.ticketStatus && (
              <p className="text-red-500 text-xs mt-1">
                {validationErrors.ticketStatus}
              </p>
            )}
          </div>

          {/* Source */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Source <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.source}
              onChange={(e) =>
                isTicketSource(e.target.value) &&
                handleFieldChange('source', e.target.value)
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              disabled={isSubmitting}
            >
              {(['Chat', 'Email', 'Phone'] as TicketSource[]).map((source) => (
                <option key={source} value={source}>
                  {source}
                </option>
              ))}
            </select>
            {validationErrors.source && (
              <p className="text-red-500 text-xs mt-1">
                {validationErrors.source}
              </p>
            )}
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Priority <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.priority}
              onChange={(e) =>
                isTicketPriority(e.target.value) &&
                handleFieldChange('priority', e.target.value)
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              disabled={isSubmitting}
            >
              {(['Low', 'Medium', 'High', 'Critical'] as TicketPriority[]).map(
                (priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ),
              )}
            </select>
            {validationErrors.priority && (
              <p className="text-red-500 text-xs mt-1">
                {validationErrors.priority}
              </p>
            )}
          </div>

          {/* Owner Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Owner <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                value={formData.ownerId}
                onChange={(e) => handleFieldChange('ownerId', e.target.value)}
                className="w-full appearance-none px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white"
                disabled={isSubmitting || usersLoading}
              >
                <option value="">Choose owner</option>
                {ownerOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
            {validationErrors.ownerId && (
              <p className="text-red-500 text-xs mt-1">
                {validationErrors.ownerId}
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-gray-200 px-6 py-4">
          <div className="grid grid-cols-2 gap-4 w-full">
            <Button
              variant="whitebg"
              size="sm"
              onClick={onClose}
              className="w-full"
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              variant="indigobg"
              size="sm"
              onClick={handleSubmit}
              className="w-full"
              disabled={isSubmitting || usersLoading}
            >
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditTicketModal;
