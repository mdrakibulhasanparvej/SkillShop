import { IconBook, IconHome, IconUser, IconUsers } from "@tabler/icons-react";
import type { Route } from "@/types";

const prefix = "/dashboard/instructor";

export const instructorRoutes: Route[] = [
  {
    title: "Instructor",
    items: [
      {
        title: "Dashboard",
        url: prefix,
        icon: IconHome,
      },
      {
        title: "My Courses",
        url: `${prefix}/courses`,
        icon: IconBook,
      },
      {
        title: "Enrollments",
        url: `${prefix}/enrollments`,
        icon: IconUsers,
      },
      {
        title: "Profile",
        url: `${prefix}/profile`,
        icon: IconUser,
      },
    ],
  },
];
