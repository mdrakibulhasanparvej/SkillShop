"use client";

import { IconCreditCard, IconRefresh } from "@tabler/icons-react";
import { useState } from "react";
import EnrollmentStatusBadge from "@/components/modules/enrollment/EnrollmentStatusBadge";
import MyPagination from "@/components/shared/Pagination";
import TableSkeleton from "@/components/shared/TableSkeleton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetAdminPayments } from "@/hooks";
import {
  type AdminPaymentsQuery,
  ENROLLMENT_STATUSES,
  type EnrollmentStatus,
} from "@/types";
import formatDate from "@/utils/formatDate";

const PAGE_SIZE = 10;

const STATUS_LABELS: Record<EnrollmentStatus, string> = {
  PENDING: "Pending",
  PAID: "Paid",
  APPROVED: "Approved",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

const STATUS_ITEMS = [
  { label: "All statuses", value: "ALL" },
  ...ENROLLMENT_STATUSES.map((status) => ({
    label: STATUS_LABELS[status],
    value: status,
  })),
];

/** Admin dashboard section: every payment attempt (enrollment) on the platform. */
export default function AdminPayments() {
  const [statusFilter, setStatusFilter] = useState<"ALL" | EnrollmentStatus>(
    "ALL",
  );
  const [page, setPage] = useState(1);

  const query: AdminPaymentsQuery = {
    status: statusFilter === "ALL" ? undefined : statusFilter,
    page,
    limit: PAGE_SIZE,
  };

  const { data, isPending, isError, isFetching, refetch } =
    useGetAdminPayments(query);
  const payments = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Payments</h2>
          <p className="text-sm text-muted-foreground">
            Every enrollment and its payment status across all workshops.
          </p>
        </div>
        <Select
          items={STATUS_ITEMS}
          value={statusFilter}
          onValueChange={(value) => {
            setStatusFilter((value ?? "ALL") as "ALL" | EnrollmentStatus);
            setPage(1);
          }}
        >
          <SelectTrigger
            className="w-[170px]"
            aria-label="Filter payments by status"
          >
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Payment status</SelectLabel>
              {STATUS_ITEMS.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      {isPending ? (
        <TableSkeleton columns={6} rows={5} />
      ) : isError ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-8 text-center">
            <p className="font-medium">Could not load payments</p>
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
      ) : payments.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-10 text-center text-muted-foreground">
            <IconCreditCard className="size-8" aria-hidden="true" />
            <p className="font-medium text-foreground">No payments found</p>
            <p className="text-sm">
              No enrollments match this payment status filter.
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              {meta?.dataCount ?? 0} payment
              {(meta?.dataCount ?? 0) === 1 ? "" : "s"}
            </span>
            {isFetching && <span>Refreshing...</span>}
          </div>

          <div className="overflow-x-auto rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Paid at</TableHead>
                  <TableHead>Enrolled on</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell>
                      <div className="min-w-0">
                        <p className="font-medium">{payment.student.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {payment.student.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{payment.course.title}</span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      ${Number(payment.amount).toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <EnrollmentStatusBadge status={payment.status} />
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                      {payment.paidAt ? formatDate(payment.paidAt) : "Not paid"}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                      {formatDate(payment.createdAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Page {meta?.page ?? page} of {meta?.totalPages ?? 1}
            </p>
            <MyPagination
              totalPages={meta?.totalPages ?? 1}
              page={page}
              handlePageChange={setPage}
            />
          </div>
        </>
      )}
    </div>
  );
}
