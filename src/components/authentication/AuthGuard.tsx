"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useEffect } from "react";
import { useGetProfile } from "@/hooks";
import {
  getSafeRedirect,
  loginRedirectPath,
  roleDashboardPath,
} from "@/lib/auth-redirect";
import AuthLoading from "./AuthLoading";

interface Props {
  children?: ReactNode;
  /**
   * Used on public auth pages (login / register): a signed-in visitor is sent
   * to `?redirect=` (if safe) or to their role dashboard, while visitors without
   * a session simply see the page.
   */
  redirectAuthenticatedUser?: boolean;
}

export default function AuthGuard({
  children,
  redirectAuthenticatedUser = false,
}: Props) {
  const router = useRouter();
  const { data, isPending, isError } = useGetProfile();
  const profile = data?.data;

  useEffect(() => {
    if (isPending) {
      return;
    }

    const searchParams = new URLSearchParams(window.location.search);
    const safeRedirect = getSafeRedirect(searchParams.get("redirect"));

    if (redirectAuthenticatedUser) {
      if (profile?.role) {
        router.replace(safeRedirect ?? roleDashboardPath(profile.role));
      }
      return;
    }

    if (isError || !profile?.role) {
      const currentPath = `${window.location.pathname}${window.location.search}`;
      router.replace(loginRedirectPath(currentPath));
    }
  }, [isError, isPending, profile, redirectAuthenticatedUser, router]);

  if (redirectAuthenticatedUser) {
    if (isPending) {
      return <AuthLoading />;
    }
    if (profile?.role) {
      return <AuthLoading label="Taking you to your dashboard" />;
    }
    return children;
  }

  if (isPending || isError || !profile?.role) {
    return <AuthLoading />;
  }

  return children;
}
