import { z } from 'zod';

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required.')
    .max(120, 'Name must be at most 120 characters.'),
  email: z
    .string()
    .trim()
    .email('Valid email address is required.')
    .max(255, 'Email must be at most 255 characters.')
    .transform((v) => v.toLowerCase()),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters.')
    .max(128, 'Password must be at most 128 characters.'),
});

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email('Valid email address is required.')
    .transform((v) => v.toLowerCase()),
  password: z.string().min(1, 'Password is required.'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
