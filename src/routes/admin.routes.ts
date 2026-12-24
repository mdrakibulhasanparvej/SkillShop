import {
  IconCreditCard,
  IconHome,
  IconUser,
  IconUsers,
} from "@tabler/icons-react";
import type { Route } from "@/types";

const prefix = "/dashboard/admin";

export const adminRoutes: Route[] = [
  {
    title: "Admin",
    items: [
      {
        title: "Dashboard",
        url: prefix,
        icon: IconHome,
      },
      {
        title: "Users",
        url: `${prefix}/users`,
        icon: IconUsers,
      },
      {
        title: "Payments",
        url: `${prefix}/payments`,
        icon: IconCreditCard,
      },
      {
        title: "Profile",
        url: `${prefix}/profile`,
        icon: IconUser,
      },
    ],
  },
];
