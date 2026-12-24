"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useEffect } from "react";
import { useGetProfile } from "@/hooks";
import { loginRedirectPath } from "@/lib/auth-redirect";
import type { Role } from "@/types";
import AccessDenied from "./AccessDenied";
import AuthLoading from "./AuthLoading";

interface Props {
  children: ReactNode;
  roles: Role[];
}

export default function RoleGuard({ children, roles }: Props) {
  const router = useRouter();
  const { data, isError, isPending } = useGetProfile();
  const profile = data?.data;

  useEffect(() => {
    if (isPending) {
      return;
    }
    if (isError || !profile?.role) {
      const currentPath = `${window.location.pathname}${window.location.search}`;
      router.replace(loginRedirectPath(currentPath));
    }
  }, [profile, isError, router, isPending]);

  if (isPending || isError || !profile?.role) {
    return <AuthLoading />;
  }

  if (roles.includes(profile.role)) {
    return <>{children}</>;
  }

  return <AccessDenied role={profile.role} />;
}
