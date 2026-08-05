import { email, z } from "zod";

const signUpSchema = z.object({
  userName: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters long.")
    .max(100, "Username cannot exceed 100 characters.")
    .regex(
      /^[a-zA-Z0-9_ ]+$/,
      "Username can only contain letters, numbers, spaces, and underscores.",
    ),

  email: z.email("Please enter a valid email address.").trim().toLowerCase(),

  password: z
    .string()
    .trim()
    .min(8, "Password must be at least 8 characters long.")
    .max(128, "Password cannot exceed 128 characters.")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
    .regex(/[0-9]/, "Password must contain at least one number.")
    .regex(
      /[!@#$%^&*()_\-+={[}\]|\\:;"'<,>.?/`~]/,
      "Password must contain at least one special character.",
    ),
});

const signInSchema = z.object({
  email: z.email("Please enter a valid email address.").trim().toLowerCase(),
  password: z
    .string()
    .trim()
    .min(8, "Password must be at least 8 characters long.")
    .max(128, "Password cannot exceed 128 characters.")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
    .regex(/[0-9]/, "Password must contain at least one number.")
    .regex(
      /[!@#$%^&*()_\-+={[}\]|\\:;"'<,>.?/`~]/,
      "Password must contain at least one special character.",
    ),
});

export { signUpSchema, signInSchema };
