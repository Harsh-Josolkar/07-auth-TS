import {z} from 'zod'


export const signUpPayloadModel = z.object({
  firstName: z.string().min(2).max(45),
  lastName: z.string().min(2).max(45),
  email: z.email(),
  password: z
    .string()
    .min(8)
    .max(66)
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/,
      'Password must include uppercase, lowercase, number, and special character',
    ),
});
export const signInPayloadModel = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8)
    .max(66)
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/,
      'Password must include uppercase, lowercase, number, and special character',
    ),
});
