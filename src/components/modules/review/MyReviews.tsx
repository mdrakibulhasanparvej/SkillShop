"use client";

import {
  IconMessageCircle,
  IconPencil,
  IconRefresh,
  IconTrash,
} from "@tabler/icons-react";
import Link from "next/link";
import type { FetchError } from "ofetch";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useDeleteReview, useGetMyReviews, useUpdateReview } from "@/hooks";
import type { Review, ReviewPayload } from "@/types";
import triggerToast from "@/utils/triggerToast";
import ReviewForm from "./ReviewForm";

/** Student dashboard section: list, edit and delete own reviews (owner only). */
export default function MyReviews() {
  const { data, isPending, isError, refetch } = useGetMyReviews();
  const { mutate: updateReview, isPending: updating } = useUpdateReview();
  const { mutate: deleteReview } = useDeleteReview();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const reviews = data?.data ?? [];

  const handleUpdate = (review: Review, payload: ReviewPayload) => {
    updateReview(
      { id: review.id, payload },
      {
        onSuccess: (res) => {
          if (!res.success) {
            triggerToast({
              type: "error",
              title: "Could not update review",
              description: res.message || "Please try again.",
            });
            return;
          }
          triggerToast({
            type: "success",
            title: "Review updated",
            description: res.message || "Your review has been updated.",
          });
          setEditingId(null);
        },
        onError: (error: FetchError) => {
          triggerToast({
            type: "error",
            title: "Could not update review",
            description:
              error.data?.message || "Something went wrong. Please try again.",
          });
        },
      },
    );
  };

  const handleDelete = (review: Review) => {
    setDeletingId(review.id);
    deleteReview(review.id, {
      onSuccess: (res) => {
        triggerToast({
          type: "success",
          title: "Review deleted",
          description: res.message || "Your review has been deleted.",
        });
      },
      onError: (error: FetchError) => {
        triggerToast({
          type: "error",
          title: "Could not delete review",
          description:
            error.data?.message || "Something went wrong. Please try again.",
        });
      },
      onSettled: () => setDeletingId(null),
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">My reviews</h2>
        <p className="text-sm text-muted-foreground">
          Edit or delete the reviews you wrote for approved workshops.
        </p>
      </div>

      {isPending ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          Loading your reviews...
        </div>
      ) : isError ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-8 text-center">
            <p className="font-medium">Could not load your reviews</p>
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
            <p className="font-medium text-foreground">
              You haven&apos;t written any reviews yet
            </p>
            <p className="text-sm">
              After a workshop is approved you can review it from the course
              page.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {reviews.map((review) => {
            const isEditing = editingId === review.id;
            const isDeleting = deletingId === review.id;

            return (
              <Card key={review.id}>
                <CardContent className="flex flex-col gap-3 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={`/courses/${review.courseId}`}
                        className="font-medium hover:underline"
                      >
                        {review.course?.title ?? "Course"}
                      </Link>
                      <p className="text-sm text-amber-500">
                        {"★".repeat(review.rating)}
                        {"☆".repeat(Math.max(5 - review.rating, 0))}
                      </p>
                    </div>
                    {!isEditing && (
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          disabled={isDeleting}
                          onClick={() => setEditingId(review.id)}
                        >
                          <IconPencil aria-hidden="true" />
                          Edit
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="destructive"
                          disabled={isDeleting}
                          onClick={() => handleDelete(review)}
                        >
                          <IconTrash aria-hidden="true" />
                          {isDeleting ? "Deleting..." : "Delete"}
                        </Button>
                      </div>
                    )}
                  </div>

                  {isEditing ? (
                    <ReviewForm
                      initialValues={{
                        rating: review.rating,
                        comment: review.comment,
                      }}
                      isPending={updating}
                      submitLabel="Save changes"
                      onCancel={() => setEditingId(null)}
                      onSubmit={(values) => handleUpdate(review, values)}
                    />
                  ) : (
                    <p className="text-sm leading-6 text-foreground/90">
                      {review.comment}
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
