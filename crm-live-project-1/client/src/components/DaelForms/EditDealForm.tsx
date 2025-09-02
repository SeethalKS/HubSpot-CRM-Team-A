import React, { useState, useEffect } from 'react';
import Button from '../Shared/button/Button';
import DropDown from '../Shared/DropDown/DropDown';
import { editDeals, Deals } from '../../utils/api/DealService/dealService';
import { dealStageOptions, priorityOptions } from '../../constant/Deal';
import { useSortedUsers } from '../../hooks/useSortedUser';
import { toast } from 'react-toastify';

interface EditDealFormProps {
  initialData?: Deals;
  onCancel: () => void;
  onSave: (updatedDeal: Deals) => void;
}

const EditDealForm = ({ initialData, onCancel, onSave }: EditDealFormProps) => {
  // Individual state for each form field
  const [dealName, setDealName] = useState('');
  const [dealStage, setDealStage] = useState('');
  const [amount, setAmount] = useState(0);
  const [ownerId, setOwnerId] = useState<number | ''>('');
  const [closeDate, setCloseDate] = useState('');
  const [priority, setPriority] = useState('');

  const { users, isLoading, error } = useSortedUsers();

  // Effect to populate form fields when initialData is available
  useEffect(() => {
    if (initialData) {
      setDealName(initialData.deal_name || '');
      setDealStage(initialData.deal_stage || '');
      setAmount(initialData.amount || 0);
      setOwnerId(initialData.ownerId || '');
      setPriority(initialData.priority || '');
      if (initialData.close_date) {
        // Format the date correctly for the <input type="date">
        const formattedDate = new Date(initialData.close_date)
          .toISOString()
          .split('T')[0];
        setCloseDate(formattedDate);
      }
    }
  }, [initialData]);

  // Show a loading state if data hasn't been passed yet
  if (!initialData) {
    return <div>Loading...</div>;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !dealName ||
      !dealStage ||
      !amount ||
      !ownerId ||
      !closeDate ||
      !priority
    ) {
      console.error('Please fill in all required fields.');
      return;
    }

    // Find the selected user to get their name
    const selectedUser = users.find((u) => u.id === Number(ownerId));

    // Construct the payload for the API call
    const updatedDealData = {
      ...initialData,
      deal_name: dealName,
      deal_stage: dealStage,
      amount: amount,
      ownerId: Number(ownerId),
      deal_owner: selectedUser ? selectedUser.name : '',
      close_date: closeDate,
      priority: priority,
    };

    try {
      const updated = await editDeals(initialData.id!, updatedDealData);
      onSave(updated);
      toast.success('Deal updated successfully!');
    } catch (error) {
      console.error('Update failed:', error);
      toast.error('Failed to update deal. Please try again.');
    }
  };

  const dealOwnerOptions =
    users?.map((user) => ({
      value: String(user.id),
      label: user.name,
    })) || [];

  return (
    <div className="h-full flex flex-col bg-white">
      <form
        id="edit-deal-form"
        onSubmit={handleSubmit}
        className="space-y-4 bg-white h-full min-h-[82vh] flex flex-col"
      >
        {/* Deal Name */}
        <div>
          <label
            htmlFor="dealName"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Deal Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="dealName"
            name="deal_name"
            className="mt-1 block w-full rounded-md border border-gray-300 p-2"
            placeholder="Enter deal name"
            value={dealName}
            onChange={(e) => setDealName(e.target.value)}
            required
          />
        </div>

        {/* Deal Stage - DropDown */}
        <DropDown
          id="dealStage"
          label="Deal Stage"
          value={dealStage}
          onChange={(e) => setDealStage(e.target.value)}
          options={dealStageOptions}
        />

        {/* Amount */}
        <div>
          <label
            htmlFor="amount"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Amount <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            id="amount"
            name="amount"
            className="mt-1 block w-full rounded-md border border-gray-300 p-2"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(parseInt(e.target.value, 10) || 0)}
            required
          />
        </div>

        {/* Deal Owner - DropDown */}
        {isLoading ? (
          <p className="text-gray-500 text-sm">Loading users...</p>
        ) : error ? (
          <p className="text-red-500 text-sm">Failed to load users</p>
        ) : (
          <DropDown
            id="dealOwner"
            label="Deal Owner"
            value={String(ownerId)}
            onChange={(e) => setOwnerId(Number(e.target.value))}
            options={dealOwnerOptions}
          />
        )}

        {/* Close Date & Priority */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="closeDate"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Close Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="closeDate"
              name="close_date"
              className="mt-1 block w-full rounded-md border border-gray-300 p-2"
              value={closeDate}
              onChange={(e) => setCloseDate(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Priority <span className="text-red-500">*</span>
            </label>
            <DropDown
              id="priority"
              label="Choose"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              options={priorityOptions}
              className="h-[40px]"
            />
          </div>
        </div>
      </form>

      {/* Buttons */}
      <div className="flex justify-end space-x-3 pt-4">
        <Button
          type="button"
          variant="whitebg"
          onClick={onCancel}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          form="edit-deal-form"
          variant="indigobg"
          className="flex-1"
        >
          Save
        </Button>
      </div>
    </div>
  );
};

export default EditDealForm;
