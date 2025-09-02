import React, { useState, useEffect } from 'react';
import {
  monthlySalesData,
  weeklySalesData,
  yearlySalesData,
} from '../../utils/api/dashboard';
import ChartLoading from './skeltons/ChartLoading';
import ChartError from './skeltons/ChartError';
// Define the shape for the raw sales data
interface SalesData {
  period: string;
  sales: number;
  goal: number;
}

// Define the shape for the data structure the chart component expects
interface ChartBar {
  label: string;
  primary: number;
  secondary: number;
  total: number;
}

const apiFetchers: Record<TimeFrame, () => Promise<SalesData[]>> = {
  monthly: monthlySalesData,
  weekly: weeklySalesData,
  yearly: yearlySalesData,
};

type TimeFrame = 'monthly' | 'weekly' | 'yearly';

// The main component that renders the chart
export const SalesChart = () => {
  // State to manage the selected time frame (e.g., 'monthly')
  const [timeFrame, setTimeFrame] = useState<TimeFrame>('monthly');
  // State to hold the data currently being displayed
  const [displayData, setDisplayData] = useState<ChartBar[]>([]);

  // State for the dynamic Y-axis max value
  const [dynamicMaxValue, setDynamicMaxValue] = useState<number>(10000);
  // State for the dynamic Y-axis labels
  const [dynamicYAxisValues, setDynamicYAxisValues] = useState<number[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Constants for chart dimensions and styling
  const chartHeight = 234;

  // This effect runs whenever the `timeFrame` state changes
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Select the correct API function from the map
        const fetcher = apiFetchers[timeFrame];
        const rawData = await fetcher();

        // Handle empty data case
        if (rawData.length === 0) {
          setDisplayData([]);
          setDynamicMaxValue(10000); // Reset to a default
          setDynamicYAxisValues([0, 2500, 5000, 7500, 10000]); // Reset to default
          return;
        }

        // --- The rest of your logic remains the same ---
        const maxSales = Math.max(...rawData.map((item) => item.sales));
        const maxGoal = Math.max(...rawData.map((item) => item.goal));

        const newMaxValue = Math.max(maxSales, maxGoal);
        setDynamicMaxValue(newMaxValue * 1.1);

        const steps = 5;
        const newYAxisValues = [];
        const stepValue = newMaxValue / steps;
        for (let i = 0; i <= steps; i++) {
          const roundedValue = Math.round((stepValue * i) / 100) * 100;
          newYAxisValues.push(roundedValue);
        }
        setDynamicYAxisValues(newYAxisValues);

        const transformedData = rawData.map((item) => ({
          label: item.period,
          primary: item.sales,
          secondary: item.goal,
          total: item.goal,
        }));
        setDisplayData(transformedData);
      } catch (err) {
        // Handle any errors from the API call
        setError(`Failed to fetch ${timeFrame} sales data.`);
        console.error(err);
      } finally {
        // Ensure loading is set to false after the fetch completes or fails
        setIsLoading(false);
      }
    };

    fetchData();
  }, [timeFrame]); // The effect depends on the `timeFrame` state

  // Helper function to format currency for display
  const formatCurrency = (value: number) => {
    // Use toLocaleString() to format the number with commas (e.g., 10,000)
    return `$${value.toLocaleString()}`;
  };

  // Handler for the select dropdown change
  const handleTimeFrameChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTimeFrame(e.target.value as TimeFrame);
  };

  if (isLoading) {
    return <ChartLoading />;
  }

  if (error) {
    return <ChartError />;
  }

  return (
    <div
      className="bg-white p-6 rounded-xl shadow-sm"
      style={{ fontFamily: 'system-ui, sans-serif' }}
    >
      {/* Header */}
      <header className="flex justify-between items-center mb-5">
        <h2 className="text-lg font-semibold">Sales Reports</h2>
        <select
          value={timeFrame}
          onChange={handleTimeFrameChange}
          className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-500 shadow-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="monthly">Monthly</option>
          <option value="weekly">Weekly</option>
          <option value="yearly">Yearly</option>
        </select>
      </header>

      {/* Chart Body */}
      <div className="w-full">
        <div className="flex items-end" style={{ height: chartHeight + 30 }}>
          {/* Y-axis Labels */}
          <div className="flex flex-col justify-between h-full text-sm text-gray-500">
            {/* The yAxisValues are now dynamic based on the selected data */}
            {[...dynamicYAxisValues].reverse().map((value) => (
              <div key={value} className="text-left">
                {formatCurrency(value)}
              </div>
            ))}
          </div>

          {/* Chart Bars Area */}
          <div
            className="flex-1 flex items-end justify-around"
            style={{ height: chartHeight }}
          >
            {displayData.map((item) => {
              // Calculate bar heights as a percentage of the dynamic max value
              const primaryHeight =
                (item.primary / dynamicMaxValue) * chartHeight;
              const secondaryHeight =
                (item.secondary / dynamicMaxValue) * chartHeight;

              return (
                <div
                  key={item.label}
                  className="flex flex-col items-center group w-full"
                >
                  <div
                    className="relative w-8 sm:w-10 md:w-8 flex flex-col justify-end transition-all duration-300"
                    style={{ height: chartHeight }}
                  >
                    {/* Background bar (goal) */}
                    <div
                      className="absolute bottom-0 w-full bg-purple-100 rounded-md transition-all duration-300 group-hover:bg-purple-200"
                      style={{ height: `${secondaryHeight}px` }}
                    />
                    {/* Foreground bar (sales) */}
                    <div
                      className="absolute bottom-0 w-full bg-[#6436e2] bg-opacity-70 rounded-md transition-all duration-300 group-hover:bg-[#5d32d3] shadow-md"
                      style={{ height: `${primaryHeight}px` }}
                    />

                    {/* Hover tooltip showing the total goal */}
                    <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                      Goal: {formatCurrency(item.total)}
                      <br></br>
                      Sales: {formatCurrency(item.primary)}
                    </div>
                  </div>

                  {/* X-axis label */}
                  <div className="mt-2 text-sm text-gray-600 font-medium">
                    {item.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesChart;
