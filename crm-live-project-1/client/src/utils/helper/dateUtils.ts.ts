/**
 * Parses a date string from multiple formats into a valid Date object.
 * Handles "YYYY-MM-DD at HH:mm" and standard formats like "Month Day, Year...".
 * @param dateStr The date string to parse.
 * @returns A Date object, or null if the string is invalid.
 */
export const parseDate = (dateStr: string | null | undefined): Date | null => {
  // 1. Handle null, undefined, or empty inputs
  if (!dateStr) {
    return null;
  }

  let date: Date;

  // 2. Check for the custom "YYYY-MM-DD at HH:mm" format first
  const customFormatRegex = /^\d{4}-\d{2}-\d{2} at \d{2}:\d{2}$/;

  if (customFormatRegex.test(dateStr)) {
    const [datePart, timePart] = dateStr.split(' at ');
    const [year, month, day] = datePart.split('-').map(Number);
    const [hours, minutes] = timePart.split(':').map(Number);
    // Create the date (remembering month is 0-indexed)
    date = new Date(year, month - 1, day, hours, minutes);
  } else {
    // 3. For all other formats (like "August 19, 2025..."), use the native parser
    date = new Date(dateStr);
  }

  // 4. The crucial safety check: this prevents the "RangeError" crash.
  return isNaN(date.getTime()) ? null : date;
};

/**
 * Formats a date string into a readable format.
 * NOTE: Renamed to `formatDate` for clarity, but you can keep `formatDateTimeDisplay`.
 * @param dateStr The date string to format.
 * @param format The desired output format.
 * @returns A formatted date string.
 */
export const formatDateTimeDisplay = (
  dateStr: string | null | undefined,
  format: 'full' | 'monthYear' | 'short' = 'full',
): string => {
  const date = parseDate(dateStr);
  if (!date) return 'Unscheduled';

  if (format === 'monthYear') {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      year: 'numeric',
    }).format(date);
  }

  if (format === 'short') {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  }

  // 'full' format
  const datePart = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date);

  const timePart = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);

  return `${datePart} at ${timePart}`;
};

/**
 * Sorts and groups an array of items by month and year.
 * @param items The array of items to process.
 * @param fallbackGroupName The name for items with no valid date.
 * @returns An object with month-year keys and arrays of items as values.
 */
export function groupAndSortByMonth<
  T extends { date: string | null | undefined },
>(items: T[], fallbackGroupName = 'Uncategorized'): Record<string, T[]> {
  // --- FIX: The sort function now correctly uses the robust `parseDate` helper ---
  const sortedItems = [...items].sort((a, b) => {
    const dateA = parseDate(a.date);
    const dateB = parseDate(b.date);

    // Treat items with no valid date as "older"
    const timeA = dateA ? dateA.getTime() : 0;
    const timeB = dateB ? dateB.getTime() : 0;

    return timeB - timeA; // Sort descending (newest first)
  });

  return sortedItems.reduce(
    (acc, item) => {
      // Use the `formatDate` function
      const key = formatDateTimeDisplay(item.date, 'monthYear');
      const groupKey = key === 'Unscheduled' ? fallbackGroupName : key;

      if (!acc[groupKey]) {
        acc[groupKey] = [];
      }
      acc[groupKey].push(item);
      return acc;
    },
    {} as Record<string, T[]>,
  );
}
