import type { EnrollmentStatus } from "@/types";

const STATUS_LABELS: Record<EnrollmentStatus, string> = {
  PENDING: "Pending payment",
  PAID: "Paid",
  APPROVED: "Approved",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

const STATUS_CLASSES: Record<EnrollmentStatus, string> = {
  PENDING: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  PAID: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  APPROVED: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  COMPLETED: "bg-teal-500/10 text-teal-700 dark:text-teal-400",
  CANCELLED: "bg-destructive/10 text-destructive",
};

export default function EnrollmentStatusBadge({
  status,
}: {
  status: EnrollmentStatus;
}) {
  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${STATUS_CLASSES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
