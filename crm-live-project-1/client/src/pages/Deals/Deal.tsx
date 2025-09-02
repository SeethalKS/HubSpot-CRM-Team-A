import { useEffect, useMemo, useState } from 'react';
import Button from '../../components/Shared/button/Button';
import Table from '../../components/Shared/Table/Table';
import DropDown from '../../components/Shared/DropDown/DropDown';
import DateDropDown from '../../components/Shared/DropDown/DateDropDown';
import SearchInputs from '../../components/Shared/SearchInput/SearchInputs';
import { Deals, getAllDeals } from '../../utils/api/DealService/dealService';
import Offcanvas from '../../components/Shared/Offcanvas/Offcanvas';

import Pagination from '../../components/Shared/Pagination/Pagination';

import { useNavigate } from 'react-router-dom';
import EditDealForm from '../../components/DaelForms/EditDealForm';
import CreateDealForm from '../../components/DaelForms/CreateDealform';
import { DealColumns } from '../../constant/Deal';

export const Deal = () => {
  const [dealOwner, setDealOwner] = useState('');
  const [dealStage, setDealStage] = useState('');
  const [closeDate, setCloseDate] = useState<Date | null>(null);
  const [createDate, setCreateDate] = useState<Date | null>(null);
  const [search, setSearch] = useState('');
  const [dealData, setDealData] = useState<Deals[]>([]);
  const [page, setpage] = useState<number>(1);
  const [isCreateDeal, setCreateDeal] = useState(false);
  const [isEditDeal, setEditDeal] = useState(false);
  const closeDrawer = () => {
    setCreateDeal(false);
    setEditDeal(false);
  };
  console.log('dealData', dealData);

  const filteredDeals = dealData.filter((deal) => {
    const matchesSearch =
      !search ||
      deal.deal_name.toLowerCase().includes(search.toLowerCase()) ||
      deal.deal_owner!.toLowerCase().includes(search.toLowerCase());

    const matchesOwner =
      dealOwner === 'all' ||
      !dealOwner ||
      deal.deal_owner!.toLowerCase().includes(dealOwner.toLowerCase());

    const matchesStage =
      dealStage === 'all' ||
      !dealStage ||
      deal.deal_stage.toLowerCase().includes(dealStage.toLowerCase());

    const matchesCloseDate =
      !closeDate ||
      (deal.close_date &&
        new Date(deal.close_date).toDateString() === closeDate.toDateString());

    const matchesCreateDate =
      !createDate ||
      (deal.createdAt &&
        new Date(deal.createdAt).toDateString() === createDate.toDateString());

    return (
      matchesSearch &&
      matchesOwner &&
      matchesStage &&
      matchesCloseDate &&
      matchesCreateDate
    );
  });
  const sortedDeals = [...filteredDeals].sort((a, b) => {
    const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return dateB - dateA; // latest first
  });

  const pageSaize = 8;
  const pagesData = sortedDeals.slice((page - 1) * pageSaize, page * pageSaize);

  const totalPages = Math.ceil(filteredDeals.length / pageSaize);

  const dealStageOptions = useMemo(() => {
    const uniqueStages = Array.from(
      new Set(
        dealData.map((deal) => deal.deal_stage).filter((s): s is string => !!s),
      ),
    );
    return [
      { value: 'all', label: 'All' },
      ...uniqueStages.map((stage) => ({ value: stage, label: stage })),
    ];
  }, [dealData]);

  const dealOwnerOptions = useMemo(() => {
    const uniqueOwners = Array.from(
      new Set(
        dealData.map((deal) => deal.deal_owner).filter((o): o is string => !!o),
      ),
    );
    return [
      { value: 'all', label: 'All' },
      ...uniqueOwners.map((owner) => ({ value: owner, label: owner })),
    ];
  }, [dealData]);

  const navigate = useNavigate();
  const handleDetails = (row: Deals) => {
    navigate(`/details/${row.id}`); // Navigate with row ID
  };

  const [edit, setEdit] = useState<Deals>();
  const handleEdit = (row: Deals) => {
    setEdit(row);
    setEditDeal(true);
  };

  useEffect(() => {
    setpage(1);
  }, [search, dealOwner, dealStage, closeDate, createDate]);

  useEffect(() => {
    getAllDeals()
      .then((data) => {
        const mappedDeals = data.map((deal) => ({
          ...deal,
          deal_owner: deal.owners?.name || 'Unknown',
        }));
        setDealData(mappedDeals);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [setDealData]);

  return (
    <>
      <div className="deals p-8 ">
        <div className="topesection  py-2 ">
          <div className="dealsTopsectoin ">
            <div className="flex justify-between  bg-white items-center content-center p-4  border-b border-gray-200 rounded-t-lg">
              {' '}
              <h3 className="text-xl font-semibold mb-4 text-center">
                Deals
              </h3>{' '}
              <div className="flex">
                {' '}
                <Button
                  variant="whitebg"
                  className="text-indigo-600 border-indigo-600 w-[120px] mx-[10px] "
                  size="sm"
                >
                  Import
                </Button>{' '}
                <Button
                  onClick={() => {
                    setCreateDeal(true);
                  }}
                  size="sm"
                  className="w-[120px]"
                >
                  Create
                </Button>
                <Offcanvas
                  isOpen={isCreateDeal}
                  onClose={closeDrawer}
                  title="Create Deal"
                >
                  <CreateDealForm
                    onCancel={closeDrawer}
                    onSave={(newDeal) => {
                      const newRow: Deals = {
                        id: String(newDeal.id ?? ''), // Convert number or undefined to string
                        deal_name: newDeal.deal_name ?? '',
                        amount: Number(newDeal.amount ?? ''),
                        deal_stage: newDeal.deal_stage ?? '',
                        deal_owner: newDeal.owners?.name ?? '',
                        createdAt: newDeal.createdAt ?? '',
                        close_date: newDeal.close_date ?? '',
                      };
                      setDealData((prev) => [...prev, newRow]);
                      setCreateDeal(false);
                    }}
                  />
                </Offcanvas>
              </div>
            </div>
          </div>{' '}
          <div className="dealsTopsectoin bg-white p-1 mb-1">
            <div className="flex items-center justify-between px-8">
              <div className="flex-1">
                <SearchInputs
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name, city..."
                  icon
                  className=""
                />
              </div>
              <div>
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={setpage}
                />
              </div>
            </div>
          </div>
          <div className="secondsection bg-white rounded">
            <div className="flex gap-4 flex-wrap p-4">
              <DropDown
                id=""
                label="Deal Owner"
                value={dealOwner}
                onChange={(e) => {
                  setDealOwner(e.target.value);
                }}
                options={dealOwnerOptions}
                className="w-[150px]"
              />
              <DropDown
                id=""
                label="Deal Stage"
                value={dealStage}
                onChange={(e) => {
                  setDealStage(e.target.value);
                }}
                options={dealStageOptions}
                className="w-[200px]"
              />{' '}
              <DateDropDown
                id=""
                value={closeDate}
                onChange={(date) => {
                  setCloseDate(date);
                }}
                className=""
                placeholder="Close Date"
              />
              <DateDropDown
                id=""
                value={createDate}
                onChange={(date) => {
                  setCreateDate(date);
                }}
                className=""
                placeholder="Crated Date"
              />
            </div>
            <Table
              columns={DealColumns}
              data={pagesData}
              onEdit={(row) => {
                handleEdit(row as Deals);
              }}
              onDetails={(row) => {
                handleDetails(row as Deals);
              }}
            />
            <Offcanvas isOpen={isEditDeal} onClose={closeDrawer} title="Edit">
              <EditDealForm
                initialData={edit}
                onCancel={closeDrawer}
                onSave={(updatedDeal) => {
                  console.log('--- Checking IDs ---');
                  console.log('Updated Deal from form:', updatedDeal);

                  // Add deal_owner field from owners.name
                  const withOwnerName = {
                    ...updatedDeal,
                    deal_owner: updatedDeal.owners?.name || '',
                  };
                  console.log('edited', withOwnerName);

                  setDealData((prev) =>
                    prev.map((deal) =>
                      deal.id === updatedDeal.id
                        ? { ...deal, ...withOwnerName }
                        : deal,
                    ),
                  );

                  setEditDeal(false);
                }}
              />
            </Offcanvas>
          </div>
        </div>
      </div>
    </>
  );
};
