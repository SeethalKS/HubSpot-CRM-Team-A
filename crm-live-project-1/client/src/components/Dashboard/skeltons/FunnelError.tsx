import { AlertTriangle } from 'lucide-react';

export const FunnelError = () => {
  return (
    // The container uses the same styles to match the layout
    <div
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center"
      // A fixed minimum height prevents the page layout from shifting
      style={{ minHeight: '365px' }}
    >
      <div className="text-center">
        {/* Error Icon */}
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
          <AlertTriangle className="w-8 h-8 text-red-500 bg-red-100" />
        </div>

        {/* Hardcoded Error Message */}
        <h3 className="mt-4 text-md font-semibold text-gray-800">
          Something Went Wrong
        </h3>
        <p className="mt-1 text-sm text-gray-500">Could not load the data.</p>
      </div>
    </div>
  );
};

export default FunnelError;
