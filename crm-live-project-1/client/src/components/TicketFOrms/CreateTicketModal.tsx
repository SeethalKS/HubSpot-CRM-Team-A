import React, { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';
import Button from '../Shared/button/Button';
import {
  Ticket,
  TicketPriority,
  TicketSource,
  TicketStatus,
} from '../../types';
import { createTicket } from '../../utils/api/Tickets/ticketService';
import { useSortedUsers } from '../../hooks/useSortedUser';
import {
  ValidationRule,
  validateForm,
} from '../../utils/validation/validation';
import { toast } from 'react-toastify';

interface TicketFormData {
  name: string;
  description: string;
  status: string;
  source: string;
  priority: string;
  ownerId: string;
  [key: string]: string;
}

// Validation rules for ticket form
const ticketValidationRules: ValidationRule<TicketFormData>[] = [
  { field: 'name', required: true },
  { field: 'status', required: true },
  { field: 'source', required: true },
  { field: 'priority', required: true },
  { field: 'ownerId', required: true },
];

interface CreateTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTicketAdded: (ticket: Ticket) => void;
}

const CreateTicketModal: React.FC<CreateTicketModalProps> = ({
  isOpen,
  onClose,
  onCreateTicketAdded,
}) => {
  const { users, isLoading } = useSortedUsers();

  const initialState: TicketFormData = {
    name: '',
    description: '',
    status: '',
    source: '',
    priority: '',
    ownerId: '',
  };

  const [formData, setFormData] = useState<TicketFormData>(initialState);
  const [validationErrors, setValidationErrors] = useState<
    Partial<TicketFormData>
  >({});

  const resetForm = () => setFormData(initialState);

  const handleSave = async () => {
    setValidationErrors({});

    // Validate before API call
    const formErrors = validateForm(formData, ticketValidationRules);
    if (Object.keys(formErrors).length > 0) {
      setValidationErrors(formErrors);
      return;
    }

    try {
      const newTicketData = {
        name: formData.name,
        description: formData.description,
        status: formData.status as TicketStatus,
        priority: formData.priority as TicketPriority,
        source: formData.source as TicketSource,
        ownerId: parseInt(formData.ownerId),
      };

      const createdTicket = await createTicket(
        newTicketData as Omit<Ticket, 'id' | 'createdDate'>,
      );

      // Enhance with owner details
      const selectedUser = users.find(
        (user) => user.id.toString() === formData.ownerId,
      );
      const enhancedTicket: Ticket = {
        ...createdTicket,
        owner: selectedUser
          ? { id: Number(selectedUser.id), name: selectedUser.name }
          : undefined,
        ticket_owner: selectedUser?.name || 'N/A',
      };

      onCreateTicketAdded(enhancedTicket);
      resetForm();
      onClose();
      toast.success('Ticket created successfully!');
    } catch (error) {
      console.error('Error creating ticket:', error);
      toast.error('Failed to create ticket. Please try again.');
    }
  };

  const handleCancel = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black bg-opacity-50">
      <div className="bg-white w-full max-w-md h-full shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Create Ticket</h2>
          <button
            onClick={handleCancel}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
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
              placeholder="Enter ticket name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm ${
                validationErrors.name ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {validationErrors.name && (
              <p className="text-red-500 text-xs mt-1">
                {validationErrors.name}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              placeholder="Enter description"
              rows={4}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm resize-none"
            />
          </div>

          {/* Ticket Status and Source */}
          <div className="grid grid-cols-2 gap-4">
            <SelectField
              label="Ticket Status"
              required
              value={formData.status}
              onChange={(val) => setFormData({ ...formData, status: val })}
              options={['New', 'Waiting on contact', 'Waiting on us', 'Closed']}
              error={validationErrors.status}
            />
            <SelectField
              label="Source"
              required
              value={formData.source}
              onChange={(val) => setFormData({ ...formData, source: val })}
              options={['Chat', 'Email', 'Phone']}
              error={validationErrors.source}
            />
          </div>

          {/* Priority */}
          <SelectField
            label="Priority"
            required
            value={formData.priority}
            onChange={(val) => setFormData({ ...formData, priority: val })}
            options={['Low', 'Medium', 'High', 'Critical']}
            error={validationErrors.priority}
          />

          {/* Ticket Owner */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ticket Owner <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                value={formData.ownerId}
                onChange={(e) =>
                  setFormData({ ...formData, ownerId: e.target.value })
                }
                className={`w-full appearance-none px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white ${
                  validationErrors.ownerId
                    ? 'border-red-500'
                    : 'border-gray-300'
                }`}
                disabled={isLoading}
              >
                <option value="">Choose owner</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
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
              onClick={handleCancel}
              className="w-full"
            >
              Cancel
            </Button>
            <Button
              variant="indigobg"
              size="sm"
              onClick={handleSave}
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Creating...' : 'Save'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface SelectFieldProps {
  label: string;
  required?: boolean;
  value: string;
  onChange: (val: string) => void;
  options: string[];
  error?: string;
}

const SelectField: React.FC<SelectFieldProps> = ({
  label,
  required,
  value,
  onChange,
  options,
  error,
}) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full appearance-none px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
        required={required}
      >
        <option value="">Choose</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
    </div>
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

export default CreateTicketModal;
