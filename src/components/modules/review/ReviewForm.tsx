"use client";

import { type FormEvent, useId, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { reviewFormSchema } from "@/schemas";

const RATING_ITEMS = [5, 4, 3, 2, 1].map((rating) => ({
  label: `${rating} — ${"★".repeat(rating)}${"☆".repeat(5 - rating)}`,
  value: String(rating),
}));

interface Props {
  initialValues?: { rating: number; comment: string };
  onSubmit: (values: { rating: number; comment: string }) => void;
  isPending: boolean;
  submitLabel?: string;
  onCancel?: () => void;
}

/** Shared rating + comment form for creating and editing a review. */
export default function ReviewForm({
  initialValues,
  onSubmit,
  isPending,
  submitLabel = "Submit review",
  onCancel,
}: Props) {
  const idPrefix = useId();
  const [rating, setRating] = useState(String(initialValues?.rating ?? 5));
  const [comment, setComment] = useState(initialValues?.comment ?? "");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const parsed = reviewFormSchema.safeParse({ rating, comment });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your review.");
      return;
    }

    onSubmit(parsed.data);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-rating`} className="text-sm font-medium">
          Rating
        </label>
        <Select
          items={RATING_ITEMS}
          value={rating}
          disabled={isPending}
          onValueChange={(value) => setRating(value ?? "5")}
        >
          <SelectTrigger id={`${idPrefix}-rating`} className="w-[220px]">
            <SelectValue placeholder="Choose a rating" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Rating</SelectLabel>
              {RATING_ITEMS.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-comment`} className="text-sm font-medium">
          Comment
        </label>
        <Textarea
          id={`${idPrefix}-comment`}
          rows={3}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="Share your experience with this workshop..."
          disabled={isPending}
        />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm" disabled={isPending}>
          {isPending && <Spinner />}
          {isPending ? "Saving..." : submitLabel}
        </Button>
        {onCancel && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={isPending}
            onClick={onCancel}
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
