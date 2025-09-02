import React, { useState, useEffect } from 'react';
// 1. Import the constant data with an alias to avoid naming conflicts
import { funnelData as staticFunnelData } from '../../constant/Dashboard';
import {
  getFunnelData as fetchDynamicData,
  StageConversion,
} from '../../utils/api/dashboard';
import { DealStagesInFunnel } from '../../types/index'; // Assuming types are in their own file
import FunnelLoading from './skeltons/FunnelLoding';
import FunnelError from './skeltons/FunnelError';

const ConversionFunnel: React.FC = () => {
  // Use a clear name for the state that will hold the combined data
  const [combinedFunnelData, setCombinedFunnelData] = useState<
    DealStagesInFunnel[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 2. Use a clearly named async function for fetching and processing
    const loadAndCombineData = async () => {
      try {
        // Fetch the dynamic percentage values from the API
        const dynamicData = await fetchDynamicData();

        if (!Array.isArray(dynamicData)) {
          throw new Error('API response was not an array as expected.');
        }

        // 3. Create a map using the correct property names ('stage' and 'percentage')
        const dynamicPercentageMap = dynamicData.reduce(
          (acc: Record<string, number>, current: StageConversion) => {
            acc[current.stage] = current.percentage;
            return acc;
          },
          {},
        );

        // 4. Combine the STATIC data with the dynamic percentages
        const finalData = staticFunnelData.map((staticItem) => ({
          ...staticItem, // Copies 'stage' and 'color' from the constant
          // Get the percentage from our map, defaulting to 0 if not found
          percentage: dynamicPercentageMap[staticItem.stage] ?? 0,
        }));

        setCombinedFunnelData(finalData);
      } catch (err) {
        setError('Failed to load funnel data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    // 5. Call the async function inside the useEffect hook
    loadAndCombineData();
  }, []);

  if (loading) {
    return <FunnelLoading itemCount={6} />;
  }
  if (error) {
    return <FunnelError />;
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-6">
        Contact to Deal Conversion
      </h3>

      <div className="space-y-4">
        {combinedFunnelData.map((item, index) => (
          <div key={index}>
            <div className="text-sm font-medium text-gray-700 mb-1">
              {item.stage}
            </div>
            <div className="w-full bg-gray-100 rounded-full h-[6px] relative overflow-hidden">
              <div
                className={`h-full ${item.color} transition-all duration-500 ease-in-out rounded-full`}
                style={{ width: `${item.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConversionFunnel;
