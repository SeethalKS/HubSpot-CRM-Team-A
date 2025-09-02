import React from 'react';
import MetricsCards from '../../components/Dashboard/MetricsCards';
import ConversionFunnel from '../../components/Dashboard/ConversionFunnel';
import SalesChart from '../../components/Dashboard/SalesChart';
import TeamPerformance from '../../components/Dashboard/TeamPerformance';
// import { Search, Bell } from 'lucide-react';

const Dashboard: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto scrollbar-hidden bg-[#f5f5f8]">
      <div className="p-8 space-y-8 flex-1">
        <div>
          <MetricsCards />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="col-span-1">
            <ConversionFunnel />
          </div>
          <div className="col-span-1 md:col-span-1 lg:col-span-3">
            <SalesChart />
          </div>
        </div>
        <div>
          <TeamPerformance />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
