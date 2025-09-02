import { Company } from '../types/company';

export const companyIndustryOptions = [
  { value: '', label: 'All Industries' },
  { value: 'Legal', label: 'Legal Services' },
  { value: 'Healthcare', label: 'Healthcare' },
  { value: 'Real Estate', label: 'Real Estate' },
  { value: 'Financial', label: 'Financial Advisory' },
  { value: 'Retail', label: 'Retail & E-commerce' },
  { value: 'IT', label: 'IT Software' },
  { value: 'Manufacturing', label: 'Manufacturing' },
];
export const sectorTypeOptions = [
  { value: 'Public', label: 'Public' },
  { value: 'Private', label: 'Private' },
];

export const leadStatusOptions = [
  { value: '', label: 'All' },
  { value: 'New', label: 'New' },
  { value: 'Open', label: 'Open' },
  { value: 'In Progress', label: 'In Progress' },
];

export const companyFields: { label: string; value: keyof Company }[] = [
  { label: 'Company Domain Name', value: 'domainName' },
  { label: 'Company Name', value: 'companyName' },
  { label: 'Industry', value: 'industryType' },
  { label: 'Phone number', value: 'phone_number' },
  { label: 'Company Owner', value: 'companyOwner' },
  { label: 'City', value: 'city' },
  { label: 'Country/Region', value: 'country' },
  { label: 'No of Employees', value: 'noOfEmployees' },
  { label: 'Annual Revenue', value: 'annual_revenue' },
  { label: 'Created Date', value: 'createdAt' },
];
