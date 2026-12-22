import { z } from "zod";

export const customerTierSchema = z.enum(["enterprise", "pro", "standard"]);

const localizedNameSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "validation.nameMin")
    .max(120, "validation.nameMax"),
});

export const createCustomerSchema = z.object({
  ar: localizedNameSchema,
  en: localizedNameSchema,
  email: z.string().trim().email("validation.emailInvalid"),
  phone: z
    .string()
    .trim()
    .min(7, "validation.phoneMin")
    .max(30, "validation.phoneMax"),
  tier: customerTierSchema,
  is_active: z.boolean(),
  avatar: z.instanceof(File).nullable().optional(),
});

export const updateCustomerSchema = z.object({
  ar: localizedNameSchema,
  en: localizedNameSchema,
  email: z.string().trim().email("validation.emailInvalid"),
  phone: z
    .string()
    .trim()
    .min(7, "validation.phoneMin")
    .max(30, "validation.phoneMax"),
  tier: customerTierSchema,
  is_active: z.boolean(),
  avatar: z.instanceof(File).nullable().optional(),
});

export type CreateCustomerValues = z.infer<typeof createCustomerSchema>;
export type UpdateCustomerValues = z.infer<typeof updateCustomerSchema>;
