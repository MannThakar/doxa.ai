import db from "../config/database";
import { Router } from "express";
import { signInSchema, signUpSchema } from "../schemas/auth";
import { errorResponse, successResponse } from "../utils/responses";
import jwt from "jsonwebtoken";
import config from "../config";

const router = Router();

router.post("/sign-up", async (req, res) => {
  try {
    const result = signUpSchema?.safeParse(req.body);

    if (!result?.success) {
      return errorResponse(res, JSON.parse(result?.error?.message), 400);
    }

    const { userName, email, password } = result?.data;

    const isUserExist = await db.users.findFirst({
      where: { email },
    });

    if (isUserExist && Object.keys(isUserExist).length !== 0) {
      return errorResponse(
        res,
        "User already exists. Please sign in to continue.",
        409,
      );
    }

    const hashedPassword = await Bun.password.hash(password);

    await db.users.create({
      data: {
        username: userName,
        email,
        password: hashedPassword,
      },
    });

    return successResponse(res, "User sign-up successfully", 201);
  } catch (error) {
    return errorResponse(res, "Something went wrong. Please try again later.");
  }
});

router.post("/sign-in", async (req, res) => {
  try {
    const result = signInSchema.safeParse(req.body);

    if (!result.success) {
      return errorResponse(res, JSON.parse(result?.error?.message), 400);
    }

    const { email, password } = result.data ?? {};

    const isUserExist = await db.users.findFirst({ where: { email } });

    if (!isUserExist || Object.keys(isUserExist).length === 0) {
      return errorResponse(
        res,
        "User doesn't exist please sign-up to continue",
        404,
      );
    }

    const isMatch = await Bun.password.verify(password, isUserExist.password);

    if (!isMatch) {
      return errorResponse(
        res,
        "Invalid email or password please try again!!!",
        400,
      );
    }

    const accecssToken = jwt.sign(
      { id: isUserExist.user_id },
      config.JWT_SECRET as string,
      { expiresIn: config.EXPIRES_IN },
    );

    return successResponse(
      res,
      accecssToken,
      200,
      "User signed in successfully",
    );
  } catch (error) {
    return errorResponse(res, "Something went wrong. Please try again later.");
  }
});

export default router;
