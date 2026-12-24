"use client";

import {
  IconArrowLeft,
  IconCalendarEvent,
  IconRefresh,
  IconUsers,
} from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import type { FetchError } from "ofetch";
import EnrollmentStatusBadge from "@/components/modules/enrollment/EnrollmentStatusBadge";
import CourseReviews from "@/components/modules/review/CourseReviews";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import {
  useCreateEnrollment,
  useGetCourse,
  useGetMyEnrollments,
  useGetProfile,
} from "@/hooks";
import type { Enrollment, EnrollmentStatus } from "@/types";
import formatDate from "@/utils/formatDate";
import triggerToast from "@/utils/triggerToast";

const ENROLLMENT_MESSAGES: Record<EnrollmentStatus, string> = {
  PENDING:
    "Payment pending — your seat is reserved for 30 minutes. If you don't complete the payment, the reservation is cancelled automatically and the seat is released.",
  PAID: "Payment received — your instructor will approve your enrollment soon.",
  APPROVED: "You're enrolled in this workshop. Your seat is confirmed.",
  COMPLETED: "You have completed this workshop.",
  CANCELLED: "Your previous enrollment was cancelled. You can enroll again.",
};

export default function CourseDetail({ courseId }: { courseId: string }) {
  const { data: profileData } = useGetProfile();
  const profile = profileData?.data;
  const isStudent = profile?.role === "STUDENT";

  const {
    data: courseData,
    isPending,
    isError,
    refetch,
  } = useGetCourse(courseId);
  const { data: enrollmentsData, isPending: enrollmentsPending } =
    useGetMyEnrollments(isStudent);

  const { mutate: enroll, isPending: enrolling } = useCreateEnrollment();

  if (isPending) {
    return (
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="h-5 w-32" />
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="flex flex-col gap-4">
            <Skeleton className="aspect-video w-full rounded-lg" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-24 w-full" />
          </div>
          <Skeleton className="h-72 w-full rounded-lg" />
        </div>
      </section>
    );
  }

  if (isError || !courseData?.data) {
    return (
      <section className="mx-auto w-full max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <p className="font-medium">Course not found</p>
            <p className="text-sm text-muted-foreground">
              This workshop may have been removed or the link is incorrect.
            </p>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => void refetch()}
              >
                <IconRefresh aria-hidden="true" />
                Try again
              </Button>
              <Button
                render={
                  <Link href="/courses">
                    <IconArrowLeft aria-hidden="true" />
                    All courses
                  </Link>
                }
              />
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  const course = courseData.data;
  const seatsLeft = Math.max(course.capacity - course.seatsTaken, 0);
  const enrollments: Enrollment[] = enrollmentsData?.data ?? [];
  const myEnrollment = enrollments.find(
    (item) => item.courseId === course.id && item.status !== "CANCELLED",
  );

  const handleEnroll = () => {
    enroll(
      { courseId: course.id },
      {
        onSuccess: (res) => {
          if (!res.success || !res.data?.paymentUrl) {
            triggerToast({
              type: "error",
              title: "Could not start enrollment",
              description: res.message || "Please try again.",
            });
            return;
          }

          // Stripe hosted Checkout page (one-time payment)
          window.location.assign(res.data.paymentUrl);
        },
        onError: (error: FetchError) => {
          triggerToast({
            type: "error",
            title: "Could not enroll",
            description:
              error.data?.message || "Something went wrong. Please try again.",
          });
        },
      },
    );
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/courses"
        className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <IconArrowLeft className="size-4" aria-hidden="true" />
        All courses
      </Link>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col gap-5">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-muted">
            {course.imageUrl ? (
              <Image
                src={course.imageUrl}
                alt={course.title}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex size-full items-center justify-center bg-gradient-to-br from-primary/15 to-primary/5 text-lg font-medium text-primary">
                {course.category}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <span className="w-fit rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
              {course.category}
            </span>
            <h1 className="text-3xl font-semibold tracking-tight">
              {course.title}
            </h1>
            <p className="text-sm text-muted-foreground">
              By {course.instructor.name}
            </p>
            <p className="whitespace-pre-line text-sm leading-7 text-foreground/90">
              {course.description}
            </p>
          </div>
        </div>

        <Card className="h-fit">
          <CardContent className="flex flex-col gap-4 p-5">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-semibold">
                ${Number(course.price).toFixed(2)}
              </span>
              <span className="text-sm text-muted-foreground">one-time</span>
            </div>

            <div className="flex flex-col gap-2 text-sm">
              <span className="flex items-center gap-2 text-muted-foreground">
                <IconCalendarEvent className="size-4" aria-hidden="true" />
                Starts {formatDate(course.startDate)}
              </span>
              <span className="flex items-center gap-2 text-muted-foreground">
                <IconUsers className="size-4" aria-hidden="true" />
                {seatsLeft === 0
                  ? "Sold out"
                  : `${seatsLeft} of ${course.capacity} seats left`}
              </span>
            </div>

            <div className="border-t pt-4">
              {!profile ? (
                <div className="flex flex-col gap-2">
                  <Button
                    render={
                      <Link
                        href={`/login?redirect=${encodeURIComponent(`/courses/${course.id}`)}`}
                      />
                    }
                  >
                    Login to enroll
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    Sign in with a student account to book a seat.
                  </p>
                </div>
              ) : !isStudent ? (
                <p className="text-sm text-muted-foreground">
                  Only students can enroll in workshops.
                </p>
              ) : enrollmentsPending ? (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Spinner /> Checking your enrollment...
                </div>
              ) : myEnrollment ? (
                <div className="flex flex-col gap-2">
                  <EnrollmentStatusBadge status={myEnrollment.status} />
                  <p className="text-xs leading-5 text-muted-foreground">
                    {ENROLLMENT_MESSAGES[myEnrollment.status]}
                  </p>
                  <Button
                    variant="outline"
                    render={<Link href="/dashboard/student" />}
                  >
                    Go to my dashboard
                  </Button>
                </div>
              ) : seatsLeft === 0 ? (
                <Button disabled className="w-full">
                  Sold out
                </Button>
              ) : (
                <>
                  <Button
                    type="button"
                    className="w-full"
                    disabled={enrolling}
                    onClick={handleEnroll}
                  >
                    {enrolling && <Spinner />}
                    {enrolling ? "Starting payment..." : "Enroll & Pay"}
                  </Button>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Secure payment with Stripe. Unpaid seats are released after
                    30 minutes.
                  </p>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="border-t pt-6">
        <CourseReviews courseId={course.id} />
      </div>
    </section>
  );
}
