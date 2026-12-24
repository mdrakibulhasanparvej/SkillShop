"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import AuthLoading from "@/components/authentication/AuthLoading";
import { useGetProfile } from "@/hooks";
import { roleDashboardPath } from "@/lib/auth-redirect";

/** Old `/dashboard/profile` link → role-scoped profile page. */
export default function DashboardProfileRedirectPage() {
  const router = useRouter();
  const { data } = useGetProfile();
  const role = data?.data?.role;

  useEffect(() => {
    if (role) {
      router.replace(`${roleDashboardPath(role)}/profile`);
    }
  }, [role, router]);

  return <AuthLoading label="Opening your profile" />;
}
