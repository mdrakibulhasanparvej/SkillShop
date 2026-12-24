import type { Role } from "@/types";

/** Where each role lands after login / when visiting an auth page while signed in. */
export const dashboardPaths: Record<Role, string> = {
  ADMIN: "/dashboard/admin",
  INSTRUCTOR: "/dashboard/instructor",
  STUDENT: "/dashboard/student",
};

export const roleDashboardPath = (role: Role | string | null | undefined) => {
  if (role && role in dashboardPaths) {
    return dashboardPaths[role as Role];
  }
  return "/";
};

const isInternalPath = (value: string) => {
  // only single-slash paths: rejects "https://...", "//evil.com" and "/\evil.com"
  if (
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.startsWith("/\\")
  ) {
    return false;
  }
  if (/[\r\n]/.test(value)) {
    return false;
  }
  try {
    const decoded = decodeURIComponent(value);
    return (
      decoded.startsWith("/") &&
      !decoded.startsWith("//") &&
      !decoded.startsWith("/\\")
    );
  } catch {
    return false;
  }
};

/**
 * Validates the `?redirect=` value used after login. Returns the path only when
 * it is a safe internal path; auth pages are rejected to avoid redirect loops.
 */
export const getSafeRedirect = (
  value: string | null | undefined,
): string | null => {
  if (!value) {
    return null;
  }

  const candidate = value.trim();
  if (!isInternalPath(candidate)) {
    return null;
  }

  const pathname = candidate.split(/[?#]/)[0] ?? "";
  if (["/login", "/register", "/registration"].includes(pathname)) {
    return null;
  }

  return candidate;
};

/** Builds `/login?redirect=<current path>` for unauthenticated private pages. */
export const loginRedirectPath = (currentPath: string) => {
  const safe = getSafeRedirect(currentPath);
  return safe ? `/login?redirect=${encodeURIComponent(safe)}` : "/login";
};
