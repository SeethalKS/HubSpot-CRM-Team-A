const ChartLoading = () => {
  return (
    <div
      className="bg-white p-6 rounded-xl shadow-sm animate-pulse"
      style={{ fontFamily: 'system-ui, sans-serif' }}
    >
      <header className="flex justify-between items-center mb-5">
        <div className="h-5 w-32 bg-gray-200 rounded"></div>
        <div className="h-8 w-28 bg-gray-200 rounded-lg"></div>
      </header>
      <div className="w-full">
        <div className="flex items-end" style={{ height: 230 + 30 }}>
          <div className="flex flex-col justify-between h-full text-sm text-gray-500 mr-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-4 w-10 bg-gray-200 rounded"></div>
            ))}
          </div>
          <div className="flex-1 flex items-end justify-around">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex flex-col items-center w-full">
                <div
                  className="relative w-8 sm:w-10 md:w-8 flex flex-col justify-end"
                  style={{ height: 200 }}
                >
                  <div
                    className="absolute bottom-0 w-full bg-gray-200 rounded-md"
                    style={{ height: `${Math.random() * 150}px` }}
                  ></div>
                  <div
                    className="absolute bottom-0 w-full bg-gray-300 rounded-md"
                    style={{ height: `${Math.random() * 100}px` }}
                  ></div>
                </div>
                <div className="mt-2 h-4 w-10 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartLoading;
