/**
 * @license
 * Apache-2.0
 * Time Utility Functions for Synapse Hub
 */

/**
 * Rounds a time string "HH:mm" or ISO string to the nearest 30-minute interval (:00 or :30)
 */
export function alignToHalfHour(timeStr: string): string {
  if (!timeStr) return formatCurrentHalfHour();

  let dateObj: Date;
  if (timeStr.includes('T') || timeStr.includes('-')) {
    dateObj = new Date(timeStr);
  } else {
    // Expecting "HH:mm"
    const [h, m] = timeStr.split(':').map(Number);
    dateObj = new Date();
    dateObj.setHours(h || 0, m || 0, 0, 0);
  }

  const minutes = dateObj.getMinutes();
  const roundedMinutes = minutes < 15 ? 0 : minutes < 45 ? 30 : 0;
  if (minutes >= 45) {
    dateObj.setHours(dateObj.getHours() + 1);
  }
  dateObj.setMinutes(roundedMinutes, 0, 0);

  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  const hours = String(dateObj.getHours()).padStart(2, '0');
  const mins = String(dateObj.getMinutes()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${mins}`;
}

/**
 * Formats current date and time rounded to half hour
 */
export function formatCurrentHalfHour(): string {
  const now = new Date();
  const minutes = now.getMinutes();
  const roundedMinutes = minutes < 15 ? 0 : minutes < 45 ? 30 : 0;
  if (minutes >= 45) {
    now.setHours(now.getHours() + 1);
  }
  now.setMinutes(roundedMinutes, 0, 0);

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const mins = String(now.getMinutes()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${mins}`;
}

export function formatDateTime(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const mins = String(date.getMinutes()).padStart(2, '0');
  const secs = String(date.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${mins}:${secs}`;
}

export function formatDateOnly(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatTimeOnly(date: Date = new Date()): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const mins = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${mins}`;
}
