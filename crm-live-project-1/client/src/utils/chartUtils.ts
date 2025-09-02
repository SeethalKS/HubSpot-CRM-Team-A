export const getStepSize = (max: number): number => {
  if (max > 40000) return 10000;
  if (max > 20000) return 5000;
  if (max > 10000) return 2000;
  if (max > 5000) return 1000;
  if (max > 2000) return 500;
  return 200;
};
