"use client";

import { IconArrowLeft, IconCircleX } from "@tabler/icons-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useCancelPayment } from "@/hooks";

/** Stripe redirects here with ?enrollment_id=... when the student cancels. */
export default function PaymentCancel() {
  const searchParams = useSearchParams();
  const enrollmentId = searchParams.get("enrollment_id");
  const started = useRef(false);

  const {
    mutate: cancelPayment,
    isPending,
    isError,
    isSuccess,
  } = useCancelPayment();

  useEffect(() => {
    if (started.current || !enrollmentId) {
      return;
    }
    started.current = true;
    cancelPayment({ enrollmentId });
  }, [cancelPayment, enrollmentId]);

  const busy = Boolean(enrollmentId) && (isPending || (!isSuccess && !isError));

  return (
    <Card className="w-full max-w-lg">
      <CardHeader className="items-center text-center">
        <div className="mb-2 flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <IconCircleX className="size-8" aria-hidden="true" />
        </div>
        <CardTitle className="text-2xl">Payment cancelled</CardTitle>
        <CardDescription>
          {busy
            ? "Releasing your reserved seat..."
            : isSuccess
              ? "Your pending booking was cancelled and your seat has been released."
              : isError
                ? "Your payment was cancelled. If a seat was reserved, it is released automatically after 30 minutes."
                : "You cancelled the checkout. No payment was taken."}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-3">
        {busy && <Spinner />}
        <div className="flex flex-wrap justify-center gap-2">
          <Link href="/dashboard/student/courses" className={buttonVariants()}>
            <IconArrowLeft aria-hidden="true" />
            Back to courses
          </Link>
          <Link
            href="/dashboard/student"
            className={buttonVariants({ variant: "outline" })}
          >
            Go to my dashboard
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
