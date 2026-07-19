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
  }
  return error?.message || fallback;
};
