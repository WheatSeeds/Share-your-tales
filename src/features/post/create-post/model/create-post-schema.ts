import { z } from "zod";

export const schema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: "Please enter a title" })
    .max(150, { message: "Title is too long" }),
  description: z
    .string()
    .trim()
    .min(80, { message: "Description is too short" })
    .max(1000, { message: "Description is too long" }),
  mediaUrl: z.string().trim().min(1),
});

export type FormValues = z.infer<typeof schema>;
