import { redirect } from "next/navigation";
import { getSafeRedirect } from "@/lib/auth-redirect";

interface RegistrationRedirectPageProps {
  searchParams: Promise<{ redirect?: string | string[] }>;
}

/** `/registration` is kept as an alias and redirects to the canonical `/register`. */
export default async function RegistrationRedirectPage({
  searchParams,
}: RegistrationRedirectPageProps) {
  const params = await searchParams;
  const redirectTo = getSafeRedirect(
    typeof params.redirect === "string" ? params.redirect : null,
  );

  redirect(
    redirectTo
      ? `/register?redirect=${encodeURIComponent(redirectTo)}`
      : "/register",
  );
}
