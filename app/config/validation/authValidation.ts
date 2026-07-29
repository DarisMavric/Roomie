import { z } from "zod";


export const registerSchema = z.object({

  name: z
    .string()
    .min(3, "Name must have at least 3 characters"),


  email: z
    .string()
    .email("Invalid email"),


  password: z
    .string()
    .min(8, "Password must have at least 8 characters"),


  confirmPassword: z
    .string()

}).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  }
);



export const loginSchema = z.object({

  email: z
    .string()
    .email("Invalid email"),


  password: z
    .string()
    .min(8, "Password must have at least 8 characters"),

});



export type registerInput = z.infer<typeof registerSchema>;

export type loginInput = z.infer<typeof loginSchema>;