const FunnelLoading = ({ itemCount = 4 }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="animate-pulse">
        <div className="h-5 bg-gray-200 rounded-md w-3/5 mb-6"></div>
        <div className="space-y-4">
          {[...Array(itemCount)].map((_, index) => (
            <div key={index}>
              <div className="h-4 bg-gray-200 rounded-md w-2/5 mb-2"></div>
              <div className="w-full bg-gray-200 rounded-full h-[6px]"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default FunnelLoading;
