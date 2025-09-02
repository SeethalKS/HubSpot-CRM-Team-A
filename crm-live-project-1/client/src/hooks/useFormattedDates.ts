// hooks/useFormattedDates.ts

export function formatDateWithTimezone(date: Date): string {
  const formatter = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const formatted = formatter.format(date);

  const offsetMinutes = date.getTimezoneOffset();
  const absOffset = Math.abs(offsetMinutes);
  const hours = Math.floor(absOffset / 60);
  const minutes = absOffset % 60;
  const sign = offsetMinutes <= 0 ? '+' : '-';

  const timezone = `GMT${sign}${hours}:${minutes.toString().padStart(2, '0')}`;

  return `${formatted} ${timezone}`;
}
