import { IconHome, IconUser } from "@tabler/icons-react";
import type { Route } from "@/types";

const prefix = "/dashboard/instructor";

export const instructorRoutes: Route[] = [
  {
    title: "Instructor",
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
