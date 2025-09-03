export class ApiError extends Error {
  statusCode: number;
  details?: any;
  constructor(statusCode: number, message: string, details?: any) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}
export const BadRequest = (msg='Bad Request', details?: any) => new ApiError(400, msg, details);
export const Unauthorized = (msg='Unauthorized', details?: any) => new ApiError(401, msg, details);
export const Forbidden = (msg='Forbidden', details?: any) => new ApiError(403, msg, details);
export const NotFound = (msg='Not Found', details?: any) => new ApiError(404, msg, details);
export const Conflict = (msg='Conflict', details?: any) => new ApiError(409, msg, details);
export const Unprocessable = (msg='Unprocessable Entity', details?: any) => new ApiError(422, msg, details);
export const Internal = (msg='Internal Server Error', details?: any) => new ApiError(500, msg, details);
