import { IconHome, IconUser } from "@tabler/icons-react";
import type { Route } from "@/types";

const prefix = "/dashboard/admin";

export const adminRoutes: Route[] = [
  {
    title: "Admin",
    items: [
      {
        title: "Dashboard",
        url: `${prefix}`,
        icon: IconHome,
      },
      {
        title: "Profile",
        url: "/dashboard/profile",
        icon: IconUser,
      },
    ],
  },
];
