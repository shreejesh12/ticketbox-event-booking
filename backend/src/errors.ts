/** An error that carries the HTTP status the API should answer with. */
export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export const badRequest = (message: string): ApiError => new ApiError(400, message);
export const unauthorized = (message = 'Authentication required'): ApiError => new ApiError(401, message);
export const forbidden = (message = 'You are not allowed to do that'): ApiError => new ApiError(403, message);
export const notFound = (message = 'Not found'): ApiError => new ApiError(404, message);
export const conflict = (message: string): ApiError => new ApiError(409, message);
