"use client";

import { IconRefresh } from "@tabler/icons-react";
import AdminPayments from "@/components/modules/admin/AdminPayments";
import AdminUsers from "@/components/modules/admin/AdminUsers";
import EnrollmentStatusChart from "@/components/modules/stats/EnrollmentStatusChart";
import StatCard from "@/components/modules/stats/StatCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetAdminStats } from "@/hooks";

const STAT_KEYS = ["a", "b", "c", "d"];

export default function AdminDashboard() {
  const statsQuery = useGetAdminStats();
  const stats = statsQuery.data?.data;
  const totals = stats?.totals;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted-foreground">Admin dashboard</p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Overview
        </h1>
        <p className="text-sm text-muted-foreground">
          Platform users, workshops, enrollments and payments.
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
            <p className="font-medium">Could not load platform stats</p>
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
            <StatCard label="Users" value={totals?.users ?? 0} />
            <StatCard label="Courses" value={totals?.courses ?? 0} />
            <StatCard label="Enrollments" value={totals?.enrollments ?? 0} />
            <StatCard
              label="Revenue"
              value={`$${Number(totals?.revenue ?? 0).toFixed(2)}`}
              hint="Paid, approved or completed"
            />
          </div>
          <EnrollmentStatusChart
            data={stats?.byStatus}
            title="Enrollments by status"
            description="Enrollment count by status across the whole platform."
          />
        </>
      )}

      <AdminUsers />
      <AdminPayments />
    </div>
  );
}
