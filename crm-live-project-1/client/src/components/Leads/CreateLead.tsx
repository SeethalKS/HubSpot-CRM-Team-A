import React, { useMemo, useState } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { Mail } from 'lucide-react';
import { CreateLeadBody } from '../../types/leads';
import { useSortedUsers } from '../../hooks/useSortedUser';
import DropDown from '../Shared/DropDown/DropDown';
import Button from '../Shared/button/Button';
import { useLeads } from '../../hooks/useLeads';
import { createLeadStatus } from '../../constant/leads';
import {
  validateForm,
  ValidationRule,
} from '../../utils/validation/validation';
import { toast } from 'react-toastify';

interface CreatedLeadProps {
  onClose: () => void;
}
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

const CreateLead: React.FC<CreatedLeadProps> = ({ onClose }) => {
  const { addLead, checkContactExists } = useLeads();
  const { users } = useSortedUsers();
  console.log('owners', { users });
  const [leadData, setLeadData] = useState<CreateLeadBody>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    jobTitle: '',
    leadStatus: '',
    ownerId: 1,
  });

  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setLeadData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status !== 'idle') setStatus('idle');
  };

  const handlePhoneChange = (value: string) => {
    setLeadData((prev) => ({ ...prev, phone: value }));
    if (status !== 'idle') setStatus('idle');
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
  const [validationErrors, setValidationErrors] = useState<
    Partial<CreateLeadBody>
  >({});

  const handleOwnerChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    setLeadData((prev) => ({
      ...prev,
      ownerId: selectedId, // or Number(selectedId) if IDs are numeric
    }));
  };

  console.log('leadData', leadData);

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();

  //   // if (!leadData.phone) {
  //   //   setPhoneError('Phone number is required');
  //   //   return;
  //   // }
  //   const formErrors = validateForm(
  //     leadData as Record<string, unknown>,
  //     leadRules,
  //   );
  //   if (Object.keys(formErrors).length > 0) {
  //     setValidationErrors(formErrors);
  //     return; // Stop the submission if there are validation errors
  //   }

  //   try {
  //     const result = await addLead(leadData);
  //     console.log('Lead created with ID:', result.id);
  //     setStatus('success');
  //     onClose();
  //   } catch (err) {
  //     console.error('Failed to create lead:', err);
  //     setStatus('error');
  //   }
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formErrors = validateForm(
      leadData as Record<string, unknown>,
      leadRules,
    );

    if (Object.keys(formErrors).length > 0) {
      setValidationErrors(formErrors);
      return;
    }

    try {
      const { emailTaken, phoneTaken } = await checkContactExists(
        leadData.email ?? '',
        leadData.phone ?? '',
      );

      const contactErrors: Record<string, string> = {};
      if (emailTaken) contactErrors.email = 'Email is already in use';
      if (phoneTaken) contactErrors.phone = 'Phone number is already in use';

      if (Object.keys(contactErrors).length > 0) {
        setValidationErrors(contactErrors);
        return;
      }

      const result = await addLead(leadData);
      console.log('Lead created with ID:', result.id);
      setStatus('success');
      toast.success('Lead created successfully!');
      onClose();
    } catch (err) {
      console.error('Failed to create lead:', err);
      setStatus('error');
      toast.error('Failed to create lead. Please try again.');
    }
  };

  return (
    <div className="bg-white rounded-lg max-w-md mx-auto h-full min-h-[87vh] flex flex-col">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col flex-grow px-3 py-3"
      >
        {/* Email */}
        <div className="mb-4">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Email {!leadData.email && <span className="text-red-500">*</span>}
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
          <label className="block text-sm font-medium text-gray-700 mb-1">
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
          {/* {phoneError && (
        <div className="text-red-500 text-xs mt-1">{phoneError}</div>
      )} */}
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
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Contact Owner
          </label>
          <DropDown
            id="ownerId"
            label="Choose"
            value={leadData.ownerId}
            onChange={handleOwnerChange}
            options={leadOwnerOptions}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Lead Status */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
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
          <Button variant="indigobg" className="flex-1" type="submit">
            Save
          </Button>
        </div>

        {/* Status Messages */}
        {status === 'success' && (
          <p className="text-green-600 text-sm text-center mt-2">
            Lead created successfully!
          </p>
        )}
        {status === 'error' && (
          <p className="text-red-600 text-sm text-center mt-2">
            Something went wrong. Please try again.
          </p>
        )}
      </form>
    </div>
  );
};

export default CreateLead;
