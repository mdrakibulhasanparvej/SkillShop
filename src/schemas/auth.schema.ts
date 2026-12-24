import z from "zod";

const passwordField = z
  .string()
  .min(1, "password is required")
  .min(8, "password must be 8 characters long")
  .max(24, "password can't be more that 24 characters")
  .regex(/[a-z]/, "password should have one small letter")
  .regex(/[A-Z]/, "password should have one capital letter");

export const loginSchema = z.object({
  email: z.email("Invalid email format"),
  password: passwordField,
});

export const registerSchema = z
  .object(
    {
      name: z.string().min(1, "Name is required"),
      email: z.email("Invalid email format"),
      password: passwordField,
      confirmPassword: z.string("password is required"),
      role: z.enum(["STUDENT", "INSTRUCTOR"]).default("STUDENT"),
    },
    "Please provide a valid object",
  )
  .refine((val) => val.password === val.confirmPassword, {
    path: ["confirmPassword"],
    message: "Password and confirm password doesn't match",
  });

export const resendOtpSchema = z.object({
  email: z.email("Invalid email format"),
});

export const forgotPasswordSchema = z.object({
  email: z.email("Invalid email format"),
});

export const resetPasswordSchema = z
  .object({
    email: z.email("Invalid email format"),
    otp: z.string("OTP is required").length(6, "OTP must be 6 digits"),
    new_password: z
      .string()
      .min(1, "password is required")
      .min(8, "password must be 8 characters long")
      .max(24, "password can't be more that 24 characters")
      .regex(/[a-z]/, "password should have one small letter")
      .regex(/[A-Z]/, "password should have one capital letter"),
    confirmPassword: z.string("password is required"),
  })
  .refine((val) => val.new_password === val.confirmPassword, {
    path: ["confirmPassword"],
    message: "Password and confirm password doesn't match",
  });
