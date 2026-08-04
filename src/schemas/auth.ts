import z, { email, trim } from "zod";

const signUpSchema = z.object({
  userName: z
    .string()
    .min(1, "Name must be atleast one charater load")
    .max(100, "Name must ve with in 100")
    .trim(),
    email: z.email
});
