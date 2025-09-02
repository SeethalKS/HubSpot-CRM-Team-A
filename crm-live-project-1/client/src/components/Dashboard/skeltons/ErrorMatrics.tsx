import { AlertTriangle } from 'lucide-react';

const ErrorMatrics = () => (
  <div className="bg-white rounded-2xl shadow-sm border p-6">
    <div className="flex items-center justify-between">
      <div className="flex-1">
        <p className="text-lg font-semibold text-gray-800">Error</p>
        <p className="text-sm text-gray-500 mt-2">Could not load the data.</p>
      </div>
      <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
        <AlertTriangle className="w-8 h-8 text-red-500 bg-red-100" />
      </div>
    </div>
  </div>
);

export default ErrorMatrics;
