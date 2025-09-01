import { z } from "zod";

export const schema = z.object({
  email: z
    .string()
    .trim()
    .email("Enter correct e-mail")
    .min(1, "This field is required"),
  password: z.string().min(5, "Password must be at least 5 characters"),
});

export type FormValues = z.infer<typeof schema>;
