"use client";

import { IconBook, IconRefresh } from "@tabler/icons-react";
import Link from "next/link";
import TableSkeleton from "@/components/shared/TableSkeleton";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetMyEnrollments } from "@/hooks";
import formatDate from "@/utils/formatDate";
import EnrollmentStatusBadge from "./EnrollmentStatusBadge";

/** Student "My Enrollments" page: enrollment history with payment status. */
export default function StudentEnrollments() {
  const enrollmentsQuery = useGetMyEnrollments();
  const enrollments = enrollmentsQuery.data?.data ?? [];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            My Enrollments
          </h1>
          <p className="text-sm text-muted-foreground">
            Every workshop you booked, with its payment status.
          </p>
        </div>
        <Link
          href="/dashboard/student/courses"
          className={buttonVariants({ variant: "outline" })}
        >
          <IconBook aria-hidden="true" />
          Browse courses
        </Link>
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
            <Link
              href="/dashboard/student/courses"
              className={`mt-2 ${buttonVariants()}`}
            >
              Browse courses
            </Link>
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
  );
}
