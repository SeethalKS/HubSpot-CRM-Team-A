import React, { useState } from 'react';
import Button from '../Shared/button/Button';
import DropDown from '../Shared/DropDown/DropDown';
import PhoneDropDown from '../Shared/DropDown/PhoneDropDown';
import type { CountryData } from 'react-phone-input-2';
import {
  validateForm,
  ValidationRule,
} from '../../utils/validation/validation';
import { useCompanyContext } from '../../context/CompanyContext';
import {
  companyIndustryOptions,
  sectorTypeOptions,
} from '../../constant/companies';
import { toast } from 'react-toastify';

// Company type
type Company = {
  id: string;
  domainName?: string;
  companyName?: string;
  companyOwner?: string;
  industryType?: string;
  sectorType?: string;
  city?: string;
  country?: string;
  noOfEmployees?: string;
  annual_revenue?: string;
  phone_number?: string;
  phoneCode?: string;
  createdAt: string;
  leadStatus: string;
};

type EditCompanyProps = {
  company: Company;
  onSave: (updated: Company) => Promise<void>;
  onClose: () => void;
};

// Validation rules - removed required for non-mandatory fields to match CreateCompany
const companyRules: ValidationRule<Company>[] = [
  {
    field: 'domainName',
    required: true,
    pattern: /^www\.(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/,
    message: 'Enter a valid domain name (e.g., www.abc.com)',
  },
  { field: 'companyName', required: true, message: 'Company name is required' },
  {
    field: 'companyOwner',
    required: true,
    message: 'Company owner is required',
  },
  {
    field: 'industryType',
    required: true,
    message: 'Industry type is required',
  },
  { field: 'sectorType', required: true, message: 'Sector type is required' },
  {
    field: 'phone_number',
    required: true,
    message: 'Phone number is required',
  },
];

const EditCompany: React.FC<EditCompanyProps> = ({
  company,
  onSave,
  onClose,
}) => {
  const { companies } = useCompanyContext();
  const [formData, setFormData] = useState<Company>({
    ...company,
    domainName: company.domainName ?? '',
    companyName: company.companyName ?? '',
    companyOwner: company.companyOwner ?? '',
    industryType: company.industryType ?? '',
    sectorType: company.sectorType ?? '',
    phone_number: company.phone_number ?? '',
    phoneCode: company.phoneCode ?? '',
    city: company.city ?? '',
    country: company.country ?? '',
    noOfEmployees: company.noOfEmployees ?? '',
    annual_revenue: company.annual_revenue ?? '',
  });

  const [validationErrors, setValidationErrors] = useState<Partial<Company>>(
    {},
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const isDomainTakenByOther = (domain: string, currentId: string) => {
    return companies.some(
      (c) =>
        c.domainName?.toLowerCase() === domain.toLowerCase() &&
        c.id !== currentId,
    );
  };
  const isCompanyOwnerTakenByOther = (owner: string, currentId: string) => {
    return companies.some(
      (c) =>
        c.companyOwner?.toLowerCase() === owner.toLowerCase() &&
        c.id !== currentId,
    );
  };

  const isPhoneTakenByOther = (phone: string, currentId: string) => {
    return companies.some(
      (c) => c.phone_number === phone && c.id !== currentId,
    );
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear validation error when user starts typing
    if (validationErrors[name as keyof Company]) {
      setValidationErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleDropdownChange =
    (field: keyof Company) => (e: React.ChangeEvent<HTMLSelectElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));

      // Clear validation error when user selects an option
      if (validationErrors[field]) {
        setValidationErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handlePhoneChange = (value: string, data: CountryData | object) => {
    if (data && 'dialCode' in data) {
      const countryData = data as CountryData;
      setFormData((prev) => ({
        ...prev,
        phone_number: value,
        phoneCode: countryData.dialCode,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        phone_number: value,
        phoneCode: '',
      }));
    }

    // Clear validation error when user enters phone number
    if (validationErrors.phone_number) {
      setValidationErrors((prev) => ({ ...prev, phone_number: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');

    // Run validation
    const formErrors = validateForm(formData, companyRules);

    // Check for duplicates
    if (
      formData.domainName &&
      isDomainTakenByOther(formData.domainName, formData.id)
    ) {
      formErrors.domainName =
        'This domain name is already used by another company.';
    }

    if (
      formData.companyOwner &&
      isCompanyOwnerTakenByOther(formData.companyOwner, formData.id)
    ) {
      formErrors.companyOwner =
        'This company owner is already assigned to another company.';
    }

    if (
      formData.phone_number &&
      isPhoneTakenByOther(formData.phone_number, formData.id)
    ) {
      formErrors.phone_number =
        'This phone number is already used by another company.';
    }

    setValidationErrors(formErrors);

    if (Object.keys(formErrors).length > 0) {
      setIsSubmitting(false);
      return;
    }

    try {
      await onSave(formData);
      setStatus('success');
      toast.success('Company updated successfully!');
      onClose();
    } catch (error) {
      console.error('Update Company Error:', error);
      setStatus('error');
      toast.error('Failed to update company. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg max-w-md mx-auto h-full min-h-[87vh] flex flex-col">
      <form onSubmit={handleSubmit} className="flex flex-col flex-grow p-4">
        {/* Domain Name */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Domain Name <span className="text-red-500">*</span>
          </label>
          <input
            name="domainName"
            value={formData.domainName}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md shadow-sm ${
              validationErrors.domainName ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter domain name (e.g., example.com)"
          />
          {validationErrors.domainName && (
            <p className="text-red-500 text-xs mt-1">
              {validationErrors.domainName}
            </p>
          )}
        </div>

        {/* Company Name */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Company Name <span className="text-red-500">*</span>
          </label>
          <input
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md shadow-sm ${
              validationErrors.companyName
                ? 'border-red-500'
                : 'border-gray-300'
            }`}
            placeholder="Enter company name"
          />
          {validationErrors.companyName && (
            <p className="text-red-500 text-xs mt-1">
              {validationErrors.companyName}
            </p>
          )}
        </div>

        {/* Company Owner */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Company Owner <span className="text-red-500">*</span>
          </label>
          <input
            name="companyOwner"
            value={formData.companyOwner}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md shadow-sm ${
              validationErrors.companyOwner
                ? 'border-red-500'
                : 'border-gray-300'
            }`}
            placeholder="Enter company owner"
          />
          {validationErrors.companyOwner && (
            <p className="text-red-500 text-xs mt-1">
              {validationErrors.companyOwner}
            </p>
          )}
        </div>

        {/* Industry and Type */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Industry <span className="text-red-500">*</span>
            </label>
            <DropDown
              label="Choose"
              id="industryType"
              value={formData.industryType || ''}
              onChange={handleDropdownChange('industryType')}
              options={companyIndustryOptions}
            />
            {validationErrors.industryType && (
              <p className="text-red-500 text-xs mt-1">
                {validationErrors.industryType}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Type <span className="text-red-500">*</span>
            </label>
            <DropDown
              label="Choose"
              id="sectorType"
              value={formData.sectorType || ''}
              onChange={handleDropdownChange('sectorType')}
              options={sectorTypeOptions}
            />
            {validationErrors.sectorType && (
              <p className="text-red-500 text-xs mt-1">
                {validationErrors.sectorType}
              </p>
            )}
          </div>
        </div>

        {/* City and Country */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              City
            </label>
            <input
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
              placeholder="Enter city"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Country/Region
            </label>
            <input
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
              placeholder="Enter country"
            />
          </div>
        </div>

        {/* Employees and Revenue */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              No of Employees
            </label>
            <input
              name="noOfEmployees"
              value={formData.noOfEmployees}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
              placeholder="Enter number"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Annual Revenue
            </label>
            <input
              name="annual_revenue"
              value={formData.annual_revenue}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
              placeholder="Enter revenue"
            />
          </div>
        </div>

        {/* Phone Number */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <PhoneDropDown
            label="Phone Number"
            value={formData.phone_number || ''}
            onChange={handlePhoneChange}
          />
          {validationErrors.phone_number && (
            <p className="text-red-500 text-xs mt-1">
              {validationErrors.phone_number}
            </p>
          )}
        </div>

        {/* Status Messages */}
        {status === 'success' && (
          <p className="text-green-600 text-sm text-center mt-4">
            Updated successfully!
          </p>
        )}
        {status === 'error' && (
          <p className="text-red-600 text-sm text-center mt-4">
            Something went wrong. Try again.
          </p>
        )}

        {/* Buttons */}
        <div className="flex justify-end space-x-4 mt-auto pt-6">
          <Button
            variant="whitebg"
            className="flex-1"
            onClick={onClose}
            type="button"
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button className="flex-1" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Updating...' : 'Update'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditCompany;
