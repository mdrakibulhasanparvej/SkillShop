import type { ReactNode } from "react";
import RoleGuard from "@/components/authentication/RoleGuard";
import DashboardShell from "@/components/modules/dashboard/DashboardShell";

export default function InstructorDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RoleGuard roles={["INSTRUCTOR"]}>
      <DashboardShell>{children}</DashboardShell>
    </RoleGuard>
  );
}
