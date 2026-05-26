import { z } from "zod";

export const storeSchema = z.object({
  name: z
    .string()
    .min(20, "Name must be at least 20 characters")
    .max(60, "Name must not exceed 60 characters"),

  email: z
    .string()
    .email("Invalid email address"),

  address: z
    .string()
    .max(400, "Address must not exceed 400 characters"),

  rating: z
    .number({
      invalid_type_error: "Rating must be a number",
    })
    .min(1, "Rating must be between 1 and 5")
    .max(5, "Rating must be between 1 and 5"),
});