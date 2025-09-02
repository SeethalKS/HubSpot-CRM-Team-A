import React, { useEffect, useState } from 'react';
import { constantMetrics } from '../../constant/Dashboard';
import { getSummary, Summary } from '../../utils/api/dashboard';
import { ConstantMetrics } from '../../types';
import Loading from './skeltons/LoadingMatrics';
import ErrorMatrics from './skeltons/ErrorMatrics';

const MetricsCards: React.FC = () => {
  const [metrics, setMetrics] = useState<ConstantMetrics[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // The useEffect hook runs once when the component mounts.
  useEffect(() => {
    const getMetrics = async () => {
      try {
        const dynamicValues = await getSummary();

        // Create a map for quick lookup of dynamic values by title
        const dynamicValueMap = dynamicValues.reduce(
          (acc: Record<string, string>, current: Summary) => {
            acc[current.title] = String(current.value);
            return acc;
          },
          {},
        );

        // Combine the constant data with the dynamic data
        const combinedMetrics: ConstantMetrics[] = constantMetrics.map(
          (metric) => ({
            ...metric,
            value: dynamicValueMap[metric.title] || 'N/A', // Use 'N/A' as a fallback
          }),
        );

        setMetrics(combinedMetrics);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    getMetrics();
  }, []); // The empty dependency array ensures this effect runs only once.
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {loading
        ? constantMetrics.map((_, index) => <Loading key={index} />)
        : error
          ? constantMetrics.map((_, index) => <ErrorMatrics key={index} />)
          : metrics.map((metric, index) => {
              const Icon = metric.icon;

              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-lg font-medium text-gray-400 mb-2">
                        {metric.title}
                      </p>
                      <p className="text-4xl font-bold text-gray-900 py-4 pr-5">
                        {metric.value}
                      </p>
                    </div>
                    <div
                      className={`w-20 h-20 ${metric.color} rounded-full flex items-center justify-center`}
                    >
                      <Icon className={`w-6 h-6 ${metric.iconColor}`} />
                    </div>
                  </div>
                </div>
              );
            })}
    </div>
  );
};

export default MetricsCards;
