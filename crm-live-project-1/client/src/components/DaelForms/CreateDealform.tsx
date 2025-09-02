import React, { useMemo, useState } from 'react';
import { createDeal, Deals } from '../../utils/api/DealService/dealService';
import Button from '../Shared/button/Button';
import { dealStageOptions, priorityOptions } from '../../constant/Deal';
import { useSortedUsers } from '../../hooks/useSortedUser';
import DropDown from '../Shared/DropDown/DropDown';
import {
  ValidationRule,
  validateForm,
} from '../../utils/validation/validation';
import { toast } from 'react-toastify';
// 👈 import validation

interface CreateDealFormProps {
  onCancel: () => void;
  onSave: (newDeal: Deals) => void;
}

const CreateDealForm = ({ onCancel, onSave }: CreateDealFormProps) => {
  const { users } = useSortedUsers();

  // Form fields
  const [dealName, setDealName] = useState('');
  const [dealStage, setDealStage] = useState('');
  const [amount, setAmount] = useState(0);
  const [ownerId, setOwnerId] = useState<string>(''); // Dropdown value as string
  const [closeDate, setCloseDate] = useState('');
  const [priority, setPriority] = useState('');

  // Validation errors
  const [errors, setErrors] = useState<Partial<Record<keyof Deals, string>>>(
    {},
  );

  // Validation rules
  const rules: ValidationRule<Deals>[] = [
    {
      field: 'deal_name',
      required: true,
      minLength: 3,
      message: 'Deal name is required (min 3 chars)',
    },
    { field: 'deal_stage', required: true, message: 'Deal stage is required' },
    { field: 'amount', required: true, message: 'Amount is required' },
    { field: 'ownerId', required: true, message: 'Deal owner is required' },
    { field: 'close_date', required: true, message: 'Close date is required' },
    { field: 'priority', required: true, message: 'Priority is required' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prepare values for validation
    const values = {
      deal_name: dealName,
      deal_stage: dealStage,
      amount,
      ownerId: Number(ownerId),
      close_date: closeDate,
      priority,
      deal_owner: '',
      createdAt: '',
    } as Deals;

    // Validate
    const validationErrors = validateForm(values, rules);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return; // stop submit if validation fails
    }

    // Build deal object
    const selectedUser = users.find((u) => u.id === Number(ownerId));
    const newDealData: Deals = {
      ...values,
      deal_owner: selectedUser ? selectedUser.name : '',
      createdAt: new Date().toISOString(),
    };

    try {
      const saved = await createDeal(newDealData);
      onSave(saved);
      toast.success('Deal created successfully!');
    } catch (error) {
      console.error('Save failed:', error);
      toast.error('Failed to save deal. Please try again.');
    }
  };

  // Dropdown options
  const dealOwnerOptions = useMemo(() => {
    return [
      { value: '', label: 'Choose' },
      ...users.map((user) => ({
        value: String(user.id),
        label: user.name,
      })),
    ];
  }, [users]);

  return (
    <div className="bg-white rounded-lg max-w-md mx-auto h-full min-h-[87vh] flex flex-col">
      <form onSubmit={handleSubmit} className="flex flex-col flex-grow">
        {/* Deal Name */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Deal Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={dealName}
            onChange={(e) => setDealName(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
          />
          {errors.deal_name && (
            <p className="text-red-500 text-xs">{errors.deal_name}</p>
          )}
        </div>

        {/* Deal Stage */}
        <div className="mb-4">
          <DropDown
            id="dealStage"
            label="Deal Stage"
            value={dealStage}
            onChange={(e) => setDealStage(e.target.value)}
            options={dealStageOptions}
          />
          {errors.deal_stage && (
            <p className="text-red-500 text-xs">{errors.deal_stage}</p>
          )}
        </div>

        {/* Amount */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Amount <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
          />
          {errors.amount && (
            <p className="text-red-500 text-xs">{errors.amount}</p>
          )}
        </div>

        {/* Deal Owner */}
        <div className="mb-4">
          <DropDown
            id="dealOwner"
            label="Deal Owner"
            value={ownerId}
            onChange={(e) => setOwnerId(e.target.value)}
            options={dealOwnerOptions}
          />
          {errors.ownerId && (
            <p className="text-red-500 text-xs">{errors.ownerId}</p>
          )}
        </div>

        {/* Close Date + Priority */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Close Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={closeDate}
              onChange={(e) => setCloseDate(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
            />
            {errors.close_date && (
              <p className="text-red-500 text-xs">{errors.close_date}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Priority <span className="text-red-500">*</span>
            </label>
            <DropDown
              id="priority"
              label="Priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              options={priorityOptions}
              className="h-[45px]"
            />
            {errors.priority && (
              <p className="text-red-500 text-xs">{errors.priority}</p>
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end space-x-4 mt-auto pt-6">
          <Button
            variant="whitebg"
            className="flex-1"
            onClick={onCancel}
            type="button"
          >
            Cancel
          </Button>
          <Button className="flex-1" type="submit">
            Save
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateDealForm;
