"use client";

import { IconRefresh } from "@tabler/icons-react";
import InstructorCourses from "@/components/modules/course/InstructorCourses";
import InstructorEnrollments from "@/components/modules/enrollment/InstructorEnrollments";
import EnrollmentStatusChart from "@/components/modules/stats/EnrollmentStatusChart";
import StatCard from "@/components/modules/stats/StatCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetInstructorStats, useGetProfile } from "@/hooks";

const STAT_KEYS = ["a", "b", "c", "d"];

export default function InstructorDashboard() {
  const { data: profileData } = useGetProfile();
  const profile = profileData?.data;
  const statsQuery = useGetInstructorStats();
  const stats = statsQuery.data?.data;
  const totals = stats?.totals;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted-foreground">
          Welcome{profile?.name ? `, ${profile.name}` : ""}
        </p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Instructor dashboard
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your workshops, approve paid enrollments and track your
          revenue.
        </p>
      </div>

      {statsQuery.isPending ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STAT_KEYS.map((key) => (
            <Skeleton key={key} className="h-24 rounded-lg" />
          ))}
        </div>
      ) : statsQuery.isError ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-8 text-center">
            <p className="font-medium">Could not load your stats</p>
            <Button
              type="button"
              variant="outline"
              onClick={() => void statsQuery.refetch()}
            >
              <IconRefresh aria-hidden="true" />
              Try again
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Courses" value={totals?.courses ?? 0} />
            <StatCard label="Students" value={totals?.students ?? 0} />
            <StatCard
              label="Revenue"
              value={`$${Number(totals?.revenue ?? 0).toFixed(2)}`}
              hint="Paid, approved or completed"
            />
            <StatCard
              label="Pending approvals"
              value={totals?.pendingApprovals ?? 0}
              hint="Paid, waiting for you"
            />
          </div>
          <EnrollmentStatusChart
            data={stats?.byStatus}
            title="Enrollments in my courses"
            description="Enrollment count by status across your workshops."
          />
        </>
      )}

      <InstructorCourses />
      <InstructorEnrollments />
    </div>
  );
}
