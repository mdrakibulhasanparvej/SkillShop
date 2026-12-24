import { IconHome, IconUser } from "@tabler/icons-react";
import type { Route } from "@/types";

const prefix = "/dashboard/student";

export const studentRoutes: Route[] = [
  {
    title: "Student",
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
