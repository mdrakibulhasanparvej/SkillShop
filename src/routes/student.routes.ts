import {
  IconBook,
  IconHome,
  IconMessageCircle,
  IconSchool,
  IconUser,
} from "@tabler/icons-react";
import type { Route } from "@/types";

const prefix = "/dashboard/student";

export const studentRoutes: Route[] = [
  {
    title: "Student",
    items: [
      {
        title: "Dashboard",
        url: prefix,
        icon: IconHome,
      },
      {
        title: "My Enrollments",
        url: `${prefix}/enrollments`,
        icon: IconBook,
      },
      {
        title: "My Reviews",
        url: `${prefix}/reviews`,
        icon: IconMessageCircle,
      },
      {
        title: "Browse Courses",
        url: `${prefix}/courses`,
        icon: IconSchool,
      },
      {
        title: "Profile",
        url: `${prefix}/profile`,
        icon: IconUser,
      },
    ],
  },
];
