import { z } from "zod";

import { GenderType } from "../../../shared/api/types";

export const schema = z.object({
  email: z.string().email("Invalid email"),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  avatarUrl: z.string().optional(),
  gender: z
    .enum([GenderType.Male, GenderType.Female], {
      message: "Please select gender",
    })
    .optional(),
  birthDate: z.string().optional(),
  country: z.string().optional(),
  phone: z
    .string()
    .optional()
    .refine(
      (value) => !value || /^\+7\d{10}$/.test(value),
      "Invalid phone number. Format: +7XXXXXXXXXX",
    ),
});

export type FormValues = z.infer<typeof schema>;
