import React, { useMemo, useState } from 'react';
import { Mail } from 'lucide-react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import Button from '../../Shared/button/Button';
import DropDown from '../../Shared/DropDown/DropDown';
import { CreateLeadBody, SingleLead } from '../../../types/leads';
import { useLeads } from '../../../hooks/useLeads';
import { createLeadStatus } from '../../../constant/leads';
import { useSortedUsers } from '../../../hooks/useSortedUser';
import {
  ValidationRule,
  validateForm,
} from '../../../utils/validation/validation';
import { toast } from 'react-toastify';
interface EditLeadProps {
  lead: SingleLead | null;
  onClose: () => void;
}

type LeadUpdatePayload = Omit<CreateLeadBody, 'id'>;
const leadRules: ValidationRule<CreateLeadBody>[] = [
  { field: 'firstName', required: true },
  { field: 'lastName', required: true },
  {
    field: 'email',
    required: true,
    pattern: /\S+@\S+\.\S+/,
    message: 'Enter a valid email address',
  },
  { field: 'phone', required: true },
  { field: 'leadStatus', required: true },
];

const EditLead: React.FC<EditLeadProps> = ({ lead, onClose }) => {
  const { updateLead, checkContactExists } = useLeads();

  const [status, setStatus] = useState<
    'idle' | 'success' | 'error' | 'submitting' | 'duplicate'
  >('idle');
  const { users } = useSortedUsers();
  const [leadData, setLeadData] = useState<LeadUpdatePayload>(() => ({
    firstName: lead?.firstName || '',
    lastName: lead?.lastName || '',
    email: lead?.email || '',
    phone: lead?.phone || '',
    ownerId: lead?.contactOwner?.id ?? 0,
    jobTitle: lead?.jobTitle || '',
    leadStatus: lead?.leadStatus || '',
  }));

  if (!lead) return <div className="p-4 text-red-500">Lead not found</div>;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setLeadData({ ...leadData, [e.target.name]: e.target.value });
  };
  const leadOwnerOptions = useMemo(() => {
    return [
      { value: '', label: 'Choose' },
      ...users.map((user) => ({
        value: String(user.id),
        label: user.name,
      })),
    ];
  }, [users]);

  const handlePhoneChange = (value: string) => {
    setLeadData({ ...leadData, phone: value });
  };
  const [validationErrors, setValidationErrors] = useState<
    Partial<CreateLeadBody>
  >({});
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lead.id) return;

    setStatus('submitting');
    const formErrors = validateForm(
      leadData as Record<string, unknown>,
      leadRules,
    );
    if (Object.keys(formErrors).length > 0) {
      setValidationErrors(formErrors);
      return; // Stop the submission if there are validation errors
    }
    try {
      const { emailTaken, phoneTaken } = await checkContactExists(
        leadData.email,
        leadData.phone,
      );

      const emailChanged = lead.email !== leadData.email;
      const phoneChanged = lead.phone !== leadData.phone;

      if ((emailTaken && emailChanged) || (phoneTaken && phoneChanged)) {
        setStatus('duplicate');
        return;
      }

      await updateLead(lead.id, leadData);
      setStatus('success');
      toast.success('Lead updated successfully!');
      onClose();
    } catch (error) {
      console.error('Update failed:', error);
      setStatus('error');
      toast.error('Failed to update lead. Please try again.');
    }
  };

  return (
    <div className="bg-white rounded-lg max-w-md mx-auto h-full min-h-[87vh] flex flex-col">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col flex-grow px-4 py-5"
      >
        {/* Email */}
        <div className="mb-4">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Email <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter"
              className="pl-10 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              // required
              value={leadData.email}
              onChange={handleChange}
            />
            {validationErrors.email && (
              <p className="text-red-500 text-xs mt-1">
                {validationErrors.email}
              </p>
            )}
          </div>
        </div>

        {/* First Name */}
        <div className="mb-4">
          <label
            htmlFor="firstName"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            placeholder="Enter"
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            // required
            value={leadData.firstName}
            onChange={handleChange}
          />
          {validationErrors.firstName && (
            <p className="text-red-500 text-xs mt-1">
              {validationErrors.firstName}
            </p>
          )}
        </div>

        {/* Last Name */}
        <div className="mb-4">
          <label
            htmlFor="lastName"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Last Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            placeholder="Enter"
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            // required
            value={leadData.lastName}
            onChange={handleChange}
          />
          {validationErrors.lastName && (
            <p className="text-red-500 text-xs mt-1">
              {validationErrors.lastName}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div className="mb-4">
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Phone Number <span className="text-red-500">*</span>
          </label>
          <PhoneInput
            country="in"
            value={leadData.phone}
            onChange={handlePhoneChange}
            inputClass="border text-sm p-2 rounded w-full mb-4"
            inputStyle={{ width: '100%' }}
            enableSearch
          />

          {validationErrors.phone && (
            <p className="text-red-500 text-xs mt-1">
              {validationErrors.phone}
            </p>
          )}
        </div>

        {/* Job Title */}
        <div className="mb-4">
          <label
            htmlFor="jobTitle"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Job Title
          </label>
          <input
            type="text"
            id="jobTitle"
            name="jobTitle"
            placeholder="Enter"
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={leadData.jobTitle}
            onChange={handleChange}
          />
        </div>

        {/* Contact Owner */}
        <div className="mb-4">
          <label
            htmlFor="ownerId"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Contact Owner
          </label>
          <DropDown
            id="ownerId"
            label="Choose"
            value={leadData.ownerId}
            onChange={(e) =>
              setLeadData((prev) => ({
                ...prev,
                ownerId: Number(e.target.value),
              }))
            }
            options={leadOwnerOptions}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Lead Status */}
        <div className="mb-4">
          <label
            htmlFor="leadStatus"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Lead Status
          </label>
          <DropDown
            id="leadStatus"
            label="Choose"
            value={leadData.leadStatus}
            onChange={(e) =>
              setLeadData((prev) => ({ ...prev, leadStatus: e.target.value }))
            }
            options={createLeadStatus}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end space-x-4 mt-auto pt-6">
          <Button
            variant="whitebg"
            className="flex-1"
            type="button"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            variant="indigobg"
            className="flex-1"
            type="submit"
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? 'Updating...' : 'Update'}
          </Button>
        </div>

        {/* Status Messages */}
        {status === 'success' && (
          <p className="text-green-600 text-sm text-center mt-2">
            Lead updated successfully!
          </p>
        )}
        {status === 'error' && (
          <p className="text-red-600 text-sm text-center mt-2">
            Something went wrong. Please try again.
          </p>
        )}
        {status === 'duplicate' && (
          <p className="text-yellow-600 text-sm text-center mt-2">
            Email or Phone number is already used by another lead.
          </p>
        )}
      </form>
    </div>
  );
};

export default EditLead;
