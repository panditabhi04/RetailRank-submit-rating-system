import { z } from "zod";

export const userSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters"),

  email: z
    .string()
    .email("Please enter a valid email address"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(16, "Password must be maximum 16 characters")
    .regex(
      /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>])/,
      "Password must contain one uppercase letter and one special character"
    ),

  address: z
    .string()
    .max(400, "Address must be maximum 400 characters"),
    role: z.enum(["Admin", "User", "StoreOwner"]),
});