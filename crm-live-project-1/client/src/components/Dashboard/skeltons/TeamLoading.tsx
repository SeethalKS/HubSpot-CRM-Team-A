const SkeletonRow: React.FC = () => (
  <div className="border border-gray-200 rounded-md py-4 px-4 flex items-center justify-between mb-2 last:mb-0">
    {/* Skeleton for Employee Name */}
    <div className="w-1/4">
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
    </div>

    <div className="flex flex-grow justify-around items-center">
      {/* Skeleton for Active Deals */}
      <div className="w-1/3 flex justify-center">
        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
      </div>

      {/* Skeleton for Closed Deals */}
      <div className="w-1/3 flex justify-center">
        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
      </div>

      {/* Skeleton for Revenue and Change */}
      <div className="flex items-center justify-end space-x-2 w-1/3">
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        <div className="h-6 w-12 bg-gray-200 rounded-md"></div>
      </div>
    </div>
  </div>
);

// This is the main skeleton component that lays out the entire structure
const TeamLoading: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-pulse">
      {/* Skeleton for Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="h-6 bg-gray-200 rounded w-1/3"></div>
        <div className="h-12 bg-gray-200 rounded-lg w-32"></div>
      </div>

      <div className="overflow-x-auto">
        <div className="max-h-80 overflow-y-auto scrollbar-hidden">
          {/* Static Table Header (no need to pulse this) */}
          <div className="bg-gray-100 text-transparent py-3 px-5 flex items-center mb-2 rounded-sm sticky top-0 z-10">
            <div className="font-medium text-md w-1/4">Employee</div>
            <div className="font-medium text-sm text-center w-1/4">
              Active Deals
            </div>
            <div className="font-medium text-sm text-center w-1/4">
              Closed Deals
            </div>
            <div className="font-medium text-sm text-right w-1/4">Revenue</div>
          </div>

          {/* Render several skeleton rows to show a list is loading */}
          {Array.from({ length: 5 }).map((_, index) => (
            <SkeletonRow key={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamLoading;
