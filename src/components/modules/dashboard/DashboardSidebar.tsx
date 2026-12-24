"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type * as React from "react";
import Logo from "@/components/shared/Logo";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useGetProfileSuspense } from "@/hooks";
import { adminRoutes } from "@/routes/admin.routes";
import { instructorRoutes } from "@/routes/instructor.routes";
import { studentRoutes } from "@/routes/student.routes";
import type { Role } from "@/types";
import DashboardFooter from "./DashboardFooter";

const routesByRole: Record<Role, typeof studentRoutes> = {
  ADMIN: adminRoutes,
  INSTRUCTOR: instructorRoutes,
  STUDENT: studentRoutes,
};

export function DashboardSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const { data } = useGetProfileSuspense();

  const profile = data?.data;

  if (!profile) {
    throw new Error("Profile response did not include user data.");
  }

  // each role gets its own menu (student / instructor / admin)
  const routes = routesByRole[profile.role] ?? [];
  // ignore a trailing slash so "/dashboard/student/" still matches
  const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
  // closes the mobile sheet after navigation; harmless on desktop
  const closeMobileSidebar = () => setOpenMobile(false);

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="data-[slot=sidebar-menu-button]:p-1.5!">
              <Link href="/" onClick={closeMobileSidebar}>
                <Logo />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {routes.map((r) => {
          return (
            <SidebarGroup key={`${r.title}`}>
              <SidebarGroupLabel>{r.title}</SidebarGroupLabel>
              <SidebarGroupContent>
                {r.items.map((i) => {
                  // exact match only — Dashboard (/dashboard/<role>) must not
                  // stay active on its child pages
                  const isActive = normalizedPathname === i.url;
                  return (
                    <SidebarMenu key={`${i.title}-${i.url}`}>
                      <SidebarMenuItem>
                        <SidebarMenuButton
                          className="mb-1"
                          render={
                            <Link href={i.url} onClick={closeMobileSidebar} />
                          }
                          isActive={isActive}
                        >
                          <i.icon />
                          {i.title}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    </SidebarMenu>
                  );
                })}
              </SidebarGroupContent>
            </SidebarGroup>
          );
        })}
      </SidebarContent>
      <DashboardFooter profile={profile} />
    </Sidebar>
  );
}
