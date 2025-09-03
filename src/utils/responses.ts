export const success = (data: any) => ({ status: 'success', data });
export const error = (message: string, code = 400, details?: any) => ({ status: 'error', message, code, details });
