"use client";

import { IconBook, IconRefresh } from "@tabler/icons-react";
import Link from "next/link";
import EnrollmentStatusBadge from "@/components/modules/enrollment/EnrollmentStatusBadge";
import MyReviews from "@/components/modules/review/MyReviews";
import EnrollmentStatusChart from "@/components/modules/stats/EnrollmentStatusChart";
import StatCard from "@/components/modules/stats/StatCard";
import TableSkeleton from "@/components/shared/TableSkeleton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useGetMyEnrollments,
  useGetProfile,
  useGetStudentStats,
} from "@/hooks";
import formatDate from "@/utils/formatDate";

const STAT_KEYS = ["a", "b", "c", "d"];

export default function StudentDashboard() {
  const { data: profileData } = useGetProfile();
  const profile = profileData?.data;
  const statsQuery = useGetStudentStats();
  const enrollmentsQuery = useGetMyEnrollments();
  const stats = statsQuery.data?.data;
  const totals = stats?.totals;
  const enrollments = enrollmentsQuery.data?.data ?? [];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted-foreground">
          Welcome{profile?.name ? `, ${profile.name}` : ""}
        </p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Student dashboard
        </h1>
        <p className="text-sm text-muted-foreground">
          Track your enrollments, payment status and reviews.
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
            <StatCard label="Enrollments" value={totals?.enrollments ?? 0} />
            <StatCard label="Approved" value={totals?.approved ?? 0} />
            <StatCard label="Completed" value={totals?.completed ?? 0} />
            <StatCard label="Reviews" value={totals?.reviews ?? 0} />
          </div>
          <EnrollmentStatusChart
            data={stats?.byStatus}
            title="My enrollments by status"
            description="Where each of your enrollments is right now."
          />
        </>
      )}

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Enrollment history
            </h2>
            <p className="text-sm text-muted-foreground">
              Every workshop you booked, with its payment status.
            </p>
          </div>
          <Button
            variant="outline"
            render={
              <Link href="/courses">
                <IconBook aria-hidden="true" />
                Browse courses
              </Link>
            }
          />
        </div>

        {enrollmentsQuery.isPending ? (
          <TableSkeleton columns={5} rows={4} />
        ) : enrollmentsQuery.isError ? (
          <Card>
            <CardContent className="flex flex-col items-center gap-3 py-8 text-center">
              <p className="font-medium">Could not load your enrollments</p>
              <Button
                type="button"
                variant="outline"
                onClick={() => void enrollmentsQuery.refetch()}
              >
                <IconRefresh aria-hidden="true" />
                Try again
              </Button>
            </CardContent>
          </Card>
        ) : enrollments.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center gap-2 py-10 text-center text-muted-foreground">
              <IconBook className="size-8" aria-hidden="true" />
              <p className="font-medium text-foreground">
                You haven&apos;t enrolled in any workshop yet
              </p>
              <p className="text-sm">
                Browse the catalog and book your first seat.
              </p>
              <Button className="mt-2" render={<Link href="/courses" />}>
                Browse courses
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="overflow-x-auto rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment status</TableHead>
                  <TableHead>Paid at</TableHead>
                  <TableHead>Enrolled on</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {enrollments.map((enrollment) => (
                  <TableRow key={enrollment.id}>
                    <TableCell>
                      <Link
                        href={`/courses/${enrollment.courseId}`}
                        className="font-medium hover:underline"
                      >
                        {enrollment.course?.title ?? "Course"}
                      </Link>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      ${Number(enrollment.amount).toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <EnrollmentStatusBadge status={enrollment.status} />
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                      {enrollment.paidAt
                        ? formatDate(enrollment.paidAt)
                        : "Not paid"}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                      {formatDate(enrollment.createdAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      <MyReviews />
    </div>
  );
}
