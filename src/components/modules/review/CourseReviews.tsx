"use client";

import { IconMessageCircle, IconRefresh } from "@tabler/icons-react";
import type { FetchError } from "ofetch";
import { useState } from "react";
import ReviewForm from "@/components/modules/review/ReviewForm";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  useCreateReview,
  useGetCourseReviews,
  useGetMyEnrollments,
  useGetMyReviews,
  useGetProfile,
} from "@/hooks";
import getInitials from "@/utils/getInitials";
import triggerToast from "@/utils/triggerToast";

function Stars({ rating }: { rating: number }) {
  return (
    <span
      role="img"
      className="text-sm tracking-tight text-amber-500"
      aria-label={`${rating} out of 5 stars`}
    >
      {"★".repeat(rating)}
      {"☆".repeat(Math.max(5 - rating, 0))}
    </span>
  );
}

/** Public reviews list on the course page + review form for eligible students. */
export default function CourseReviews({ courseId }: { courseId: string }) {
  const { data: profileData } = useGetProfile();
  const profile = profileData?.data;
  const isStudent = profile?.role === "STUDENT";

  const {
    data: reviewsData,
    isPending,
    isError,
    refetch,
  } = useGetCourseReviews(courseId);
  const { data: myEnrollmentsData } = useGetMyEnrollments(isStudent);
  const { data: myReviewsData } = useGetMyReviews(isStudent);
  const { mutate: createReview, isPending: creating } =
    useCreateReview(courseId);
  const [formKey, setFormKey] = useState(0);

  const reviews = reviewsData?.data ?? [];
  const myReview = (myReviewsData?.data ?? []).find(
    (review) => review.courseId === courseId,
  );
  const eligibleForReview =
    isStudent &&
    (myEnrollmentsData?.data ?? []).some(
      (enrollment) =>
        enrollment.courseId === courseId &&
        (enrollment.status === "APPROVED" || enrollment.status === "COMPLETED"),
    );

  const handleCreate = (values: { rating: number; comment: string }) => {
    createReview(values, {
      onSuccess: (res) => {
        if (!res.success) {
          triggerToast({
            type: "error",
            title: "Could not submit review",
            description: res.message || "Please try again.",
          });
          return;
        }
        triggerToast({
          type: "success",
          title: "Review submitted",
          description: "Thanks for sharing your experience.",
        });
        setFormKey((key) => key + 1);
      },
      onError: (error: FetchError) => {
        triggerToast({
          type: "error",
          title: "Could not submit review",
          description:
            error.data?.message || "Something went wrong. Please try again.",
        });
      },
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">
          Reviews {reviewsData ? `(${reviews.length})` : ""}
        </h2>
        <p className="text-sm text-muted-foreground">
          What students said after completing this workshop.
        </p>
      </div>

      {/* review form / status for students */}
      {isStudent && !myReview && eligibleForReview && (
        <Card>
          <CardContent className="flex flex-col gap-3 p-4">
            <p className="text-sm font-medium">Write a review</p>
            <ReviewForm
              key={formKey}
              onSubmit={handleCreate}
              isPending={creating}
              submitLabel="Submit review"
            />
          </CardContent>
        </Card>
      )}

      {isStudent && myReview && (
        <p className="rounded-md border bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
          You already reviewed this course. You can edit or delete your review
          from your student dashboard.
        </p>
      )}

      {isStudent && !myReview && !eligibleForReview && (
        <p className="text-sm text-muted-foreground">
          You can write a review once your enrollment is approved or completed.
        </p>
      )}

      {isPending ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          Loading reviews...
        </div>
      ) : isError ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-8 text-center">
            <p className="font-medium">Could not load reviews</p>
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
      ) : reviews.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-8 text-center text-muted-foreground">
            <IconMessageCircle className="size-8" aria-hidden="true" />
            <p className="font-medium text-foreground">No reviews yet</p>
            <p className="text-sm">Be the first to share your experience.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {reviews.map((review) => (
            <Card key={review.id}>
              <CardContent className="flex flex-col gap-2 p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Avatar className="size-8">
                    <AvatarImage
                      src={review.student?.avatarUrl ?? undefined}
                      alt={review.student?.name ?? "Student"}
                    />
                    <AvatarFallback>
                      {getInitials(review.student?.name ?? "S")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">
                      {review.student?.name ?? "Student"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="ml-auto">
                    <Stars rating={review.rating} />
                  </div>
                </div>
                <p className="text-sm leading-6 text-foreground/90">
                  {review.comment}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
