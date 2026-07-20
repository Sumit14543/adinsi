export const getApiError = (error, fallback = 'An unexpected error occurred') => {
  if (typeof error === 'string') return error;
  const data = error?.response?.data;
  if (data) {
    if (typeof data === 'string') return data;
    if (Array.isArray(data.non_field_errors)) return data.non_field_errors.join(', ');
    if (typeof data.non_field_errors === 'string') return data.non_field_errors;
    if (typeof data.error === 'string') return data.error;
    if (typeof data.message === 'string') return data.message;
    if (typeof data.detail === 'string') return data.detail;
    if (data.errors && typeof data.errors === 'object') {
      const firstKey = Object.keys(data.errors)[0];
      if (firstKey && Array.isArray(data.errors[firstKey])) {
        return data.errors[firstKey][0];
      }
    }
    const dataKeys = Object.keys(data);
    if (dataKeys.length > 0) {
      for (const key of dataKeys) {
        if (Array.isArray(data[key]) && data[key].length > 0 && typeof data[key][0] === 'string') {
          return data[key][0];
        }
      }
    }
  }
  return error?.message || fallback;
};
