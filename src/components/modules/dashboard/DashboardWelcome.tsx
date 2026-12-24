"use client";

import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGetProfile } from "@/hooks";
import type { Role } from "@/types";

const roleLabels: Record<Role, string> = {
  ADMIN: "Administrator",
  INSTRUCTOR: "Instructor",
  STUDENT: "Student",
};

interface Props {
  title: string;
  description: string;
  upcoming: string[];
}

/** Temporary role dashboard body for Phase 2 — replaced by real data in later phases. */
export default function DashboardWelcome({
  title,
  description,
  upcoming,
}: Props) {
  const { data } = useGetProfile();
  const profile = data?.data;

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted-foreground">
          Welcome{profile?.name ? `, ${profile.name}` : ""}
          {profile?.role ? ` · ${roleLabels[profile.role]}` : ""}
        </p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">{description}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Coming next on this page</CardTitle>
          <CardDescription>
            Your account, menu and route protection are ready. These sections
            are added in the next phases.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {upcoming.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link
            href="/dashboard/profile"
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View your profile
            <IconArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </CardContent>
      </Card>
    </section>
  );
}
