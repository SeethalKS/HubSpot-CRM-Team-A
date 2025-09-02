import { useEffect, useState } from 'react';
import { TeamMember, teamPerformance } from '../../utils/api/dashboard';
import TeamLoading from './skeltons/TeamLoading';

const TeamPerformance = () => {
  const [teamData, setTeamData] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await teamPerformance();
        setTeamData(data);
        setError(null);
      } catch (err) {
        setError(
          'Failed to fetch team performance data. Please try again later.',
        );
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <TeamLoading />;
  }
  if (error) {
    return console.log('data not fetching');
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const exportToCSV = () => {
    const headers = [
      'Employee',
      'Active Deals',
      'Closed Deals',
      'Revenue',
      'Change',
    ];
    const rows = teamData.map((emp) => [
      emp.name,
      emp.activeDeals,
      emp.closedDeals,
      emp.revenue,
      `${emp.changeType === 'positive' ? '+' : ''}${emp.change}%`,
    ]);
    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map(String)
          .map((field) => `"${field.replace(/"/g, '""')}"`)
          .join(','),
      )
      .join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'team_performance.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Team Performance Tracking
        </h3>
        <button
          className="px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 text-md text-[#6436e2] font-medium border border-[#6436e2]"
          onClick={exportToCSV}
        >
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <div className="max-h-80 overflow-y-auto scrollbar-hidden">
          {/* Header Row - Use a flex container for alignment */}
          <div className="bg-gray-100 text-gray-900 py-3 px-5 flex items-center mb-2 rounded-sm sticky top-0 z-10">
            {' '}
            {/* Added rounded-lg and mb-2 */}
            <div className="font-medium text-md w-1/4">Employee</div>{' '}
            {/* Adjust widths as needed */}
            <div className="font-medium text-sm text-center w-1/4">
              Active Deals
            </div>
            <div className="font-medium text-sm text-center w-1/4">
              Closed Deals
            </div>
            <div className="font-medium text-sm text-right w-1/4">Revenue</div>
          </div>

          {/* Data Rows - Loop through teamData for each "card" */}
          {teamData.map((employee, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-md py-4 px-4 flex items-center justify-between mb-2 last:mb-0"
            >
              {/* Employee Name */}
              <div className="font-medium text-gray-900 w-1/4">
                {' '}
                {/* Adjust width to match header */}
                {employee.name}
              </div>

              {/* Grouped data for Deals and Revenue */}
              <div className="flex flex-grow justify-around items-center text-gray-900">
                <span className="font-medium text-center w-1/3">
                  {' '}
                  {/* Active Deals */}
                  {employee.activeDeals}
                </span>
                <span className="font-medium text-center w-1/3">
                  {' '}
                  {/* Closed Deals */}
                  {employee.closedDeals}
                </span>
                <div className="flex items-center justify-end space-x-2 w-1/3">
                  {' '}
                  {/* Revenue and change */}
                  <span className="font-medium">
                    {formatCurrency(employee.revenue)}
                  </span>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded ${
                      employee.changeType === 'positive'
                        ? 'text-green-600 bg-green-50'
                        : 'text-red-600 bg-red-50'
                    }`}
                  >
                    {employee.changeType === 'positive' ? '+' : ''}
                    {employee.change}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamPerformance;
