import type { Response } from "express";

const errorResponse = (
  response: Response,
  errorMessage: string,
  statusCode = 500,
  details?: string,
): Response =>
  response.status(statusCode).json({
    isSuccess: false,
    status: statusCode,
    error: errorMessage,
    ...(details && { details }),
  });

const successResponse = (
  response: Response,
  data: any,
  statusCode = 200,
  message?: string,
): Response =>
  response.status(statusCode).json({
    isSuccess: true,
    status: statusCode,
    data,
    ...(message && { message }),
  });

export { errorResponse, successResponse };
