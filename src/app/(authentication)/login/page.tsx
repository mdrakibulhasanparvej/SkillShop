import AuthGuard from "@/components/authentication/AuthGuard";
import { LoginForm } from "@/components/forms/LoginForm";
import { getSafeRedirect } from "@/lib/auth-redirect";

interface LoginPageProps {
  searchParams: Promise<{ redirect?: string | string[] }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const redirectTo = getSafeRedirect(
    typeof params.redirect === "string" ? params.redirect : null,
  );

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <AuthGuard redirectAuthenticatedUser>
          <LoginForm redirectTo={redirectTo} />
        </AuthGuard>
      </div>
    </div>
  );
}
