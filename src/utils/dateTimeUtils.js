/**
 * Convert a GMT/UTC datetime string to IST (Indian Standard Time) datetime-local format
 * @param {string} gmtDateString - UTC ISO string or any date string parsable by Date()
 * @returns {string} - datetime-local string (YYYY-MM-DDThh:mm) in IST
 */
export const gmtToIst = (gmtDateString) => {
  if (!gmtDateString) return '';
  const date = new Date(gmtDateString);
  if (isNaN(date.getTime())) return '';

  // Convert to IST by adding 5 hours 30 minutes
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  const istDate = new Date(date.getTime() + istOffsetMs);

  const year = istDate.getUTCFullYear();
  const month = String(istDate.getUTCMonth() + 1).padStart(2, '0');
  const day = String(istDate.getUTCDate()).padStart(2, '0');
  const hours = String(istDate.getUTCHours()).padStart(2, '0');
  const minutes = String(istDate.getUTCMinutes()).padStart(2, '0');

  return `${year}-${month}-${day}T${hours}:${minutes}`;
};

/**
 * Convert a local datetime string (from datetime-local input, assumed IST) to GMT/UTC ISO string
 * @param {string} istDateString - datetime-local string (YYYY-MM-DDThh:mm) in local IST
 * @returns {string} - UTC ISO string (YYYY-MM-DDTHH:mm:ss.sssZ)
 */
export const istToGmt = (istDateString) => {
  if (!istDateString) return null;
  // Append seconds and timezone offset (we interpret input as IST)
  // Create a Date object assuming the input is in IST (UTC+5:30)
  const [datePart, timePart] = istDateString.split('T');
  const [year, month, day] = datePart.split('-');
  const [hours, minutes] = timePart.split(':');

  // Create a date in UTC by subtracting 5 hours 30 minutes from the intended IST time
  // Approach: create a Date object using UTC components, then subtract offset
  const istDate = new Date(Date.UTC(year, month-1, day, hours, minutes, 0));
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  const utcDate = new Date(istDate.getTime() - istOffsetMs);
  return utcDate.toISOString();
};

export const formatIst12Hour = (utcDateString) => {
  if (!utcDateString) return 'N/A';
  
  // First convert to IST datetime-local (24-hour)
  const istDateTime = gmtToIst(utcDateString);
  if (!istDateTime) return 'Invalid date';
  
  const [datePart, timePart] = istDateTime.split('T');
  const [year, month, day] = datePart.split('-');
  let [hours, minutes] = timePart.split(':');
  
  // Convert to 12-hour format
  const hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  const paddedHour = String(hour12).padStart(2, '0');
  
  return `${day}/${month}/${year} ${paddedHour}:${minutes} ${ampm}`;
};