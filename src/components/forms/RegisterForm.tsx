"use client";

import { IconEye, IconEyeClosed } from "@tabler/icons-react";
import { useForm } from "@tanstack/react-form";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FetchError } from "ofetch";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRegister } from "@/hooks";
import { registerSchema } from "@/schemas";
import type { RegisterRole } from "@/types";
import triggerToast from "@/utils/triggerToast";
import GoogleAuthButton from "../Buttons/GoogleAuthButton";
import { Spinner } from "../ui/spinner";

const ROLE_ITEMS: { label: string; value: RegisterRole }[] = [
  { label: "Student — browse and book workshops", value: "STUDENT" },
  { label: "Instructor — create and manage workshops", value: "INSTRUCTOR" },
];

interface RegisterFormProps extends React.ComponentProps<"div"> {
  redirectTo?: string | null;
}

export function RegisterForm({
  className,
  redirectTo,
  ...props
}: RegisterFormProps) {
  const [showPassword, setShowPassword] = useState(true);

  const { mutate: register, isPending } = useRegister();
  const router = useRouter();

  const loginHref = redirectTo
    ? `/login?redirect=${encodeURIComponent(redirectTo)}`
    : "/login";

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "STUDENT" as RegisterRole,
    },

    validators: {
      onSubmit: ({ value }) => {
        const result = registerSchema.safeParse(value);
        return result.success ? undefined : result.error;
      },
    },

    onSubmit: ({ value, formApi }) => {
      register(
        {
          name: value.name,
          email: value.email,
          password: value.password,
          role: value.role,
        },
        {
          onSuccess: (res) => {
            if (!res.success) {
              triggerToast({
                type: "error",
                title: "Registration Failure",
                description: res.message || "Internal Server error",
              });
              return;
            }

            triggerToast({
              type: "success",
              title: "Verify your email",
              description:
                res.message ||
                "Please provide the 6 digit OTP sent to your email",
            });
            formApi.reset();

            const params = new URLSearchParams({ email: value.email });
            if (redirectTo) {
              params.set("redirect", redirectTo);
            }
            router.push(`/registration/verify-email?${params.toString()}`);
          },
          onError: (err: FetchError) => {
            const message = err.data?.message;
            triggerToast({
              type: "error",
              title: "Error occurred during registration",
              description: message || "Internal Server Error",
            });
          },
        },
      );
    },
  });

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className="p-6 md:p-8"
          >
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Create your account</h1>
                <p className="text-sm text-balance text-muted-foreground">
                  Join SkillShop as a student or an instructor
                </p>
              </div>

              {/* name */}
              <form.Field name="name">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                      <Input
                        name={field.name}
                        id={field.name}
                        type="text"
                        autoComplete="name"
                        onBlur={field.handleBlur}
                        placeholder="Your name"
                        onChange={(e) => field.handleChange(e.target.value)}
                        value={field.state.value}
                        aria-invalid={isInvalid}
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>

              {/* email */}
              <form.Field name="email">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                      <Input
                        name={field.name}
                        id={field.name}
                        type="email"
                        autoComplete="email"
                        onBlur={field.handleBlur}
                        placeholder="you@example.com"
                        onChange={(e) => field.handleChange(e.target.value)}
                        value={field.state.value}
                        aria-invalid={isInvalid}
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>

              <Field className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <form.Field name="password">
                  {(field) => {
                    const isInvalid =
                      field.state.meta.isTouched && !field.state.meta.isValid;
                    return (
                      <Field data-invalid={isInvalid}>
                        <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() =>
                              setShowPassword((visible) => !visible)
                            }
                            className="absolute right-2 translate-y-1.5"
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                          >
                            {showPassword ? (
                              <IconEye size={20} />
                            ) : (
                              <IconEyeClosed size={20} />
                            )}
                          </button>
                          <Input
                            name={field.name}
                            id={field.name}
                            type={showPassword ? "text" : "password"}
                            autoComplete="new-password"
                            onBlur={field.handleBlur}
                            placeholder="your password"
                            onChange={(e) => field.handleChange(e.target.value)}
                            value={field.state.value}
                            aria-invalid={isInvalid}
                          />
                        </div>
                        {isInvalid && (
                          <FieldError errors={field.state.meta.errors} />
                        )}
                      </Field>
                    );
                  }}
                </form.Field>

                <form.Field name="confirmPassword">
                  {(field) => {
                    const isInvalid =
                      field.state.meta.isTouched && !field.state.meta.isValid;
                    return (
                      <Field data-invalid={isInvalid}>
                        <FieldLabel htmlFor={field.name}>
                          Confirm Password
                        </FieldLabel>
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() =>
                              setShowPassword((visible) => !visible)
                            }
                            className="absolute right-2 translate-y-1.5"
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                          >
                            {showPassword ? (
                              <IconEye size={20} />
                            ) : (
                              <IconEyeClosed size={20} />
                            )}
                          </button>
                          <Input
                            name={field.name}
                            id={field.name}
                            type={showPassword ? "text" : "password"}
                            autoComplete="new-password"
                            onBlur={field.handleBlur}
                            placeholder="confirm password"
                            onChange={(e) => field.handleChange(e.target.value)}
                            value={field.state.value}
                            aria-invalid={isInvalid}
                          />
                        </div>
                        {isInvalid && (
                          <FieldError errors={field.state.meta.errors} />
                        )}
                      </Field>
                    );
                  }}
                </form.Field>
              </Field>

              <form.Field name="role">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>
                        I am joining as
                      </FieldLabel>
                      <Select
                        items={ROLE_ITEMS}
                        value={field.state.value}
                        onValueChange={(value) =>
                          field.handleChange(
                            (value ?? "STUDENT") as RegisterRole,
                          )
                        }
                      >
                        <SelectTrigger
                          id={field.name}
                          className="w-full"
                          disabled={isPending}
                          aria-invalid={isInvalid}
                        >
                          <SelectValue placeholder="Select a role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>Roles</SelectLabel>
                            {ROLE_ITEMS.map((item) => (
                              <SelectItem key={item.value} value={item.value}>
                                {item.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>

              <Button disabled={isPending} type="submit">
                {isPending && <Spinner />}
                {isPending ? "Registering.." : "Create Account"}
              </Button>

              <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                Or
              </FieldSeparator>

              <GoogleAuthButton isRegister redirectTo={redirectTo} />

              <FieldDescription className="text-center">
                Already have an account? <Link href={loginHref}>Sign in</Link>
              </FieldDescription>
            </FieldGroup>
          </form>

          <div className="relative hidden bg-muted md:block">
            <Image
              fill
              priority
              sizes="(min-width: 768px) 50vw, 0px"
              src="/registerBanner.png"
              alt="Register form image"
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.8]"
            />
          </div>
        </CardContent>
      </Card>

      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our{" "}
        <Link href="/terms-of-service">Terms of Service</Link> and{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </FieldDescription>
    </div>
  );
}
