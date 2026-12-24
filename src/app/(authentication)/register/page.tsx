import AuthGuard from "@/components/authentication/AuthGuard";
import { RegisterForm } from "@/components/forms/RegisterForm";
import { getSafeRedirect } from "@/lib/auth-redirect";

interface RegisterPageProps {
  searchParams: Promise<{ redirect?: string | string[] }>;
}

export default async function RegisterPage({
  searchParams,
}: RegisterPageProps) {
  const params = await searchParams;
  const redirectTo = getSafeRedirect(
    typeof params.redirect === "string" ? params.redirect : null,
  );

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <AuthGuard redirectAuthenticatedUser>
          <RegisterForm redirectTo={redirectTo} />
        </AuthGuard>
      </div>
    </div>
  );
}
