import { object, string } from "zod";

export const loginValidation = object({
  email: string().email("Invalid email"),
  password: string()
    .min(8, "Password must be more than 8 characters")
    .max(32, "Password is too long")
});