"use client";

import { IconCircleCheck, IconCircleX, IconClock } from "@tabler/icons-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { FetchError } from "ofetch";
import { useEffect, useRef } from "react";
import EnrollmentStatusBadge from "@/components/modules/enrollment/EnrollmentStatusBadge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useVerifyPayment } from "@/hooks";

/** Stripe redirects here with ?session_id=... after a Checkout attempt. */
export default function PaymentSuccess() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const started = useRef(false);

  const {
    mutate: verify,
    data,
    isPending,
    isError,
    error,
  } = useVerifyPayment();

  useEffect(() => {
    if (started.current || !sessionId) {
      return;
    }
    started.current = true;
    verify({ sessionId });
  }, [sessionId, verify]);

  const enrollment = data?.data;
  const errorMessage = (error as FetchError<{ message?: string }> | null)?.data
    ?.message;
  const paid =
    enrollment?.status === "PAID" ||
    enrollment?.status === "APPROVED" ||
    enrollment?.status === "COMPLETED";

  return (
    <Card className="w-full max-w-lg">
      <CardHeader className="items-center text-center">
        <div className="mb-2 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          {!sessionId || isError ? (
            <IconCircleX className="size-8" aria-hidden="true" />
          ) : isPending || !enrollment ? (
            <Spinner className="size-6" />
          ) : paid ? (
            <IconCircleCheck className="size-8" aria-hidden="true" />
          ) : (
            <IconClock className="size-8" aria-hidden="true" />
          )}
        </div>
        <CardTitle className="text-2xl">
          {!sessionId
            ? "Missing payment session"
            : isError
              ? "Could not verify payment"
              : isPending || !enrollment
                ? "Confirming your payment..."
                : paid
                  ? "Payment successful"
                  : enrollment.status === "CANCELLED"
                    ? "Booking cancelled"
                    : "Payment not completed yet"}
        </CardTitle>
        <CardDescription>
          {!sessionId
            ? "This page needs the Stripe session id in the URL."
            : isError
              ? errorMessage ||
                "We could not confirm this payment. If money was deducted, contact support."
              : isPending || !enrollment
                ? "Please wait while we confirm your payment with Stripe."
                : paid
                  ? "Your payment is confirmed. Your instructor will approve your enrollment next."
                  : enrollment.status === "CANCELLED"
                    ? "This booking was cancelled and the seat was released."
                    : "Stripe has not confirmed this payment yet. If you completed the payment, refresh this page in a moment. Unpaid seats are released after 30 minutes."}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-4">
        {enrollment && (
          <div className="flex flex-col items-center gap-1 text-center text-sm">
            {enrollment.course?.title && (
              <span className="font-medium">{enrollment.course.title}</span>
            )}
            <EnrollmentStatusBadge status={enrollment.status} />
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-2">
          <Link href="/dashboard/student" className={buttonVariants()}>
            Go to my dashboard
          </Link>
          <Link
            href="/dashboard/student/courses"
            className={buttonVariants({ variant: "outline" })}
          >
            Browse more courses
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
