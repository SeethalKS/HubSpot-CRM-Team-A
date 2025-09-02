import React, { useState, useMemo } from 'react';

import { useNavigate } from 'react-router-dom';
import Button from '../../components/Shared/button/Button';
import Offcanvas from '../../components/Shared/Offcanvas/Offcanvas';
import SearchInputs from '../../components/Shared/SearchInput/SearchInputs';
import DropDown from '../../components/Shared/DropDown/DropDown';
import DateDropDown from '../../components/Shared/DropDown/DateDropDown';
import Table, { Column } from '../../components/Shared/Table/Table';
import Pagination from '../../components/Shared/Pagination/Pagination';
import EditCompany from '../../components/Companies/EditCompany';
import CreateCompany from '../../components/Companies/CreateCompany';
import { Company } from '../../types/company';
import { useCompanyContext } from '../../context/CompanyContext';
import {
  companyIndustryOptions,
  leadStatusOptions,
} from '../../constant/companies';
import { formatDateWithTimezone } from '../../hooks/useFormattedDates';

const companyColumns: Column<Company>[] = [
  { label: 'Company Name', accessor: 'companyName' },
  { label: 'Company Owner', accessor: 'companyOwner' },
  { label: 'Phone Number', accessor: 'phone_number' },
  { label: 'Industry', accessor: 'industryType' },
  { label: 'City', accessor: 'city' },
  { label: 'Country/Region', accessor: 'country' },
  {
    label: 'Created Date',
    accessor: 'createdAt',
    getCellContent: (value) =>
      typeof value === 'string' || value instanceof Date ? (
        <span className="text-gray-700">
          {formatDateWithTimezone(new Date(value))}
        </span>
      ) : (
        ''
      ),
  },
];

const Companies: React.FC = () => {
  const navigate = useNavigate();
  const { companies, refreshCompanies, updateCompany } = useCompanyContext();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedLeadStatus, setSelectedLeadStatus] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const [isCreateOpen, setCreateOpen] = useState(false);
  const [isEditOpen, setEditOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);

  const countryOptions = useMemo(() => {
    const uniqueCountries = Array.from(
      new Set(companies.map((c) => c.country).filter(Boolean)),
    );
    return [
      { label: 'All Countries', value: '' },
      ...uniqueCountries.map((country) => ({ label: country, value: country })),
    ];
  }, [companies]);

  const cityOptions = useMemo(() => {
    const uniqueCities = Array.from(
      new Set(companies.map((c) => c.city).filter(Boolean)),
    );
    return [
      { label: 'All Cities', value: '' },
      ...uniqueCities.map((city) => ({ label: city, value: city })),
    ];
  }, [companies]);
  // Filtering logic (simplified version)
  const filteredCompanies = Array.isArray(companies)
    ? companies.filter((company) => {
        const matchesSearch =
          `${company.companyName} ${company.phone_number} ${company.city}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesIndustry =
          !selectedIndustry ||
          company.industryType
            ?.toLowerCase()
            .includes(selectedIndustry.toLowerCase());

        const matchesCity =
          !selectedCity ||
          company.city?.toLowerCase() === selectedCity.toLowerCase();

        const matchesCountry =
          !selectedCountry ||
          company.country?.toLowerCase() === selectedCountry.toLowerCase();

        const matchesLeadStatus =
          !selectedLeadStatus ||
          (company.leadStatus &&
            company.leadStatus.toLowerCase() ===
              selectedLeadStatus.toLowerCase());

        const matchesCreatedDate =
          !selectedDate ||
          (company.createdAt &&
            new Date(company.createdAt).toDateString() ===
              selectedDate.toDateString());

        return (
          matchesSearch &&
          matchesIndustry &&
          matchesCity &&
          matchesCountry &&
          matchesLeadStatus &&
          matchesCreatedDate
        );
      })
    : [];

  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCompanies = filteredCompanies.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handleEdit = (row: Company) => {
    setEditingCompany(row);
    setEditOpen(true);
  };

  const handleDetails = (row: Company) => {
    navigate(`/companies/${row.id}`, { state: { company: row } });
  };

  const handleSave = async (updatedData: Company) => {
    try {
      await updateCompany(updatedData.id, updatedData);
      await refreshCompanies();
      setEditOpen(false);
      setEditingCompany(null);
    } catch (error) {
      console.error('Failed to update company:', error);
    }
  };

  const closeDrawer = () => {
    setCreateOpen(false);
    setEditOpen(false);
    setEditingCompany(null);
  };

  return (
    <div className="tickets p-8 ">
      <div className="top-section py-2">
        <div className="tickets-top-section">
          <div className="flex justify-between bg-white items-center content-center p-4 border-b border-gray-200 rounded-t-lg">
            <h3 className="text-xl font-semibold mb-4 text-center">
              Companies
            </h3>
            <div className="flex">
              <Button
                variant="whitebg"
                className="text-indigo-600 border-indigo-600 w-[120px] mx-[10px]"
                size="sm"
                onClick={() => alert('Import clicked!')}
              >
                Import
              </Button>
              <Button
                onClick={() => setCreateOpen(true)}
                size="sm"
                className="w-[120px]"
              >
                Create
              </Button>
            </div>
          </div>
        </div>

        <div className="tickets-top-section bg-white p-1 mb-1">
          <div className="flex items-center justify-between px-8">
            <div className="flex-1">
              <SearchInputs
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, phone, city..."
                icon
              />
            </div>
            <div>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
        </div>

        <div className="second-section bg-white rounded">
          <div className="flex gap-4 flex-wrap p-4">
            <DropDown
              id="industryType"
              label="Industry Type"
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              options={companyIndustryOptions}
              className="w-[180px]"
            />
            <DropDown
              id="city"
              label="City"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              options={cityOptions}
              className="w-[150px]"
            />
            <DropDown
              id="country"
              label="Country/Region"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              options={countryOptions}
              className="w-[180px]"
            />

            <DropDown
              id="leadStatus"
              label="Lead Status"
              value={selectedLeadStatus}
              onChange={(e) => setSelectedLeadStatus(e.target.value)}
              options={leadStatusOptions}
              className="w-[150px]"
            />
            <DateDropDown
              id="createdAt"
              placeholder="Created Date"
              value={selectedDate}
              onChange={setSelectedDate}
            />
          </div>

          <div
            className="pb-1 overflow-y-auto"
            style={{ maxHeight: 'calc(100vh - 300px)' }}
          >
            <Table
              columns={companyColumns}
              data={paginatedCompanies}
              onEdit={handleEdit}
              onDetails={handleDetails}
              showCheckbox={false}
            />
          </div>
        </div>
      </div>

      <Offcanvas
        isOpen={isCreateOpen}
        onClose={closeDrawer}
        title="Create Company"
      >
        <CreateCompany onClose={closeDrawer} onCreated={refreshCompanies} />
      </Offcanvas>

      <Offcanvas isOpen={isEditOpen} onClose={closeDrawer} title="Edit Company">
        {editingCompany && (
          <EditCompany
            company={editingCompany}
            onSave={handleSave}
            onClose={closeDrawer}
          />
        )}
      </Offcanvas>
    </div>
  );
};

export default Companies;
