import { AlertTriangle } from 'lucide-react';

const ChartError = () => {
  return (
    <div
      className="bg-white p-6 rounded-xl shadow-sm border"
      style={{ fontFamily: 'system-ui, sans-serif' }}
    >
      <header className="flex justify-between items-center mb-5">
        <h2 className="text-lg font-semibold text-red-600">Sales Reports</h2>
        <div className="px-3 py-1.5 border border-red-300 rounded-lg text-sm text-red-500 bg-red-50">
          Error
        </div>
      </header>
      <div className="flex flex-col items-center justify-center h-[260px] ">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
          <AlertTriangle className="w-8 h-8 text-red-500 bg-red-100" />
        </div>
        <p className="text-red-500 font-medium">Failed to load data</p>
      </div>
    </div>
  );
};

export default ChartError;
