import { ApiResponse } from '../types';

export function successResponse<T>(payload: T[]): ApiResponse<T> {
  return {
    success: true,
    status: 'SUCCESS',
    code: 200,
    payload,
    tm: new Date().toISOString(),
    errors: [],
  };
}

export function errorResponse(code: number, errors: string[]): ApiResponse {
  return {
    success: false,
    status: 'ERROR',
    code,
    payload: [],
    tm: new Date().toISOString(),
    errors,
  };
}
