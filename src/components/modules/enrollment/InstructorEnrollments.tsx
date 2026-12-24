"use client";

import { IconRefresh, IconUsers } from "@tabler/icons-react";
import type { FetchError } from "ofetch";
import { useState } from "react";
import TableSkeleton from "@/components/shared/TableSkeleton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useGetInstructorEnrollments,
  useUpdateEnrollmentStatus,
} from "@/hooks";
import type {
  Enrollment,
  EnrollmentStatus,
  InstructorEnrollmentAction,
} from "@/types";
import formatDate from "@/utils/formatDate";
import triggerToast from "@/utils/triggerToast";
import EnrollmentStatusBadge from "./EnrollmentStatusBadge";

const ACTION_SUCCESS: Record<InstructorEnrollmentAction, string> = {
  APPROVED: "Enrollment approved",
  COMPLETED: "Enrollment marked as completed",
  CANCELLED: "Enrollment cancelled and seat released",
};

/** Instructor "Enrolled students" section: approve, complete or cancel. */
export default function InstructorEnrollments() {
  const { data, isPending, isError, refetch } = useGetInstructorEnrollments();
  const { mutate: updateStatus } = useUpdateEnrollmentStatus();
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const enrollments = data?.data ?? [];

  const handleAction = (
    enrollment: Enrollment,
    status: InstructorEnrollmentAction,
  ) => {
    setUpdatingId(enrollment.id);

    updateStatus(
      { id: enrollment.id, payload: { status } },
      {
        onSuccess: (res) => {
          if (!res.success) {
            triggerToast({
              type: "error",
              title: "Update failed",
              description: res.message || "Could not update the enrollment.",
            });
            return;
          }
          triggerToast({
            type: "success",
            title: ACTION_SUCCESS[status],
            description: `${enrollment.student?.name ?? "Student"} · ${enrollment.course?.title ?? "Course"}`,
          });
        },
        onError: (error: FetchError) => {
          triggerToast({
            type: "error",
            title: "Update failed",
            description:
              error.data?.message ||
              "Could not update the enrollment. Try again.",
          });
        },
        onSettled: () => setUpdatingId(null),
      },
    );
  };

  const renderActions = (enrollment: Enrollment) => {
    const busy = updatingId === enrollment.id;
    const status: EnrollmentStatus = enrollment.status;
    const buttons: {
      label: string;
      action: InstructorEnrollmentAction;
      variant: "default" | "outline" | "destructive";
    }[] = [];

    if (status === "PAID") {
      buttons.push({
        label: "Approve",
        action: "APPROVED",
        variant: "default",
      });
    }
    if (status === "APPROVED") {
      buttons.push({
        label: "Complete",
        action: "COMPLETED",
        variant: "default",
      });
    }
    if (["PENDING", "PAID", "APPROVED"].includes(status)) {
      buttons.push({
        label: "Cancel",
        action: "CANCELLED",
        variant: "destructive",
      });
    }

    if (buttons.length === 0) {
      return <span className="text-xs text-muted-foreground">—</span>;
    }

    return (
      <div className="flex flex-wrap justify-end gap-2">
        {buttons.map((button) => (
          <Button
            key={button.action}
            type="button"
            size="sm"
            variant={button.variant}
            disabled={busy}
            onClick={() => handleAction(enrollment, button.action)}
          >
            {busy ? "Saving..." : button.label}
          </Button>
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">
          Enrolled students
        </h2>
        <p className="text-sm text-muted-foreground">
          Approve paid enrollments, mark them completed, or cancel to release a
          seat.
        </p>
      </div>

      {isPending ? (
        <TableSkeleton columns={5} rows={4} />
      ) : isError ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <p className="font-medium">Could not load enrollments</p>
            <Button
              type="button"
              variant="outline"
              onClick={() => void refetch()}
            >
              <IconRefresh aria-hidden="true" />
              Try again
            </Button>
          </CardContent>
        </Card>
      ) : enrollments.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-10 text-center text-muted-foreground">
            <IconUsers className="size-8" aria-hidden="true" />
            <p className="font-medium text-foreground">No enrollments yet</p>
            <p className="text-sm">
              When a student books one of your workshops it will show up here.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Enrolled</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {enrollments.map((enrollment) => (
                <TableRow key={enrollment.id}>
                  <TableCell>
                    <div className="min-w-0">
                      <p className="font-medium">
                        {enrollment.student?.name ?? "Student"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {enrollment.student?.email ?? ""}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">
                      {enrollment.course?.title ?? "Course"}
                    </span>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    ${Number(enrollment.amount).toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <EnrollmentStatusBadge status={enrollment.status} />
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                    {formatDate(enrollment.createdAt)}
                  </TableCell>
                  <TableCell className="text-right">
                    {renderActions(enrollment)}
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
