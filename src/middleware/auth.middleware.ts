import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

import config from "../config";
import { errorResponse } from "../utils/responses";

interface JwtPayload {
  userId: string;
  email: string;
}

const authenticateUser = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return errorResponse(res, "Missing access token", 401);
  }

  if (!authHeader.startsWith("Bearer ")) {
    return errorResponse(res, "Invalid authorization header", 401);
  }

  const accessToken = authHeader.split(" ")[1];

  try {
    const payload = jwt.verify(
      accessToken as string,
      config.JWT_SECRET as string,
    );

    if (typeof payload === "object" && payload !== null) {
      req.user = payload.userId;
      next();
    }
  } catch (error) {
    console.error(error);

    return errorResponse(res, "Invalid or expired access token", 401);
  }
};

export default authenticateUser;
