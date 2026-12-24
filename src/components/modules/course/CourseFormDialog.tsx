"use client";

import type { FetchError } from "ofetch";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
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
import { useCreateCourse, useUpdateCourse } from "@/hooks";
import { courseFormSchema } from "@/schemas";
import {
  COURSE_CATEGORIES,
  type Course,
  type CourseCategory,
  type CourseFormPayload,
} from "@/types";
import triggerToast from "@/utils/triggerToast";

const CATEGORY_ITEMS = COURSE_CATEGORIES.map((category) => ({
  label: category,
  value: category,
}));

interface Props {
  course?: Course;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Create / edit course form inside a dialog (used on the instructor dashboard). */
export default function CourseFormDialog({
  course,
  open,
  onOpenChange,
}: Props) {
  const [title, setTitle] = useState(course?.title ?? "");
  const [description, setDescription] = useState(course?.description ?? "");
  const [category, setCategory] = useState<CourseCategory>(
    course?.category ?? COURSE_CATEGORIES[0],
  );
  const [price, setPrice] = useState(course ? String(course.price) : "");
  const [capacity, setCapacity] = useState(
    course ? String(course.capacity) : "",
  );
  const [startDate, setStartDate] = useState(
    course ? course.startDate.slice(0, 10) : "",
  );
  const [image, setImage] = useState<File | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const createMutation = useCreateCourse();
  const updateMutation = useUpdateCourse();
  const isPending = course
    ? updateMutation.isPending
    : createMutation.isPending;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const parsed = courseFormSchema.safeParse({
      title,
      description,
      category,
      price,
      capacity,
      startDate,
    });

    if (!parsed.success) {
      setFormError(
        parsed.error.issues.map((issue) => issue.message).join("; "),
      );
      return;
    }

    const payload: CourseFormPayload = { ...parsed.data, image };

    const callbacks = {
      onSuccess: (res: { success: boolean; message: string }) => {
        if (!res.success) {
          setFormError(res.message || "Could not save the course.");
          return;
        }
        triggerToast({
          type: "success",
          title: course ? "Course updated" : "Course created",
          description: res.message,
        });
        onOpenChange(false);
      },
      onError: (error: FetchError) => {
        setFormError(
          error.data?.message || "Could not save the course. Please try again.",
        );
      },
    };

    if (course) {
      updateMutation.mutate({ id: course.id, payload }, callbacks);
    } else {
      createMutation.mutate(payload, callbacks);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {course ? "Edit course" : "Create course"}
            </DialogTitle>
            <DialogDescription>
              {course
                ? "Update the workshop details. Capacity cannot go below the seats already taken."
                : "Add a new workshop. It appears in the public catalog right away."}
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-4 py-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="course-title" className="text-sm font-medium">
                Title
              </label>
              <Input
                id="course-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="e.g. React & Next.js in Practice"
                disabled={isPending}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="course-description"
                className="text-sm font-medium"
              >
                Description
              </label>
              <Textarea
                id="course-description"
                rows={4}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="What will students learn in this workshop?"
                disabled={isPending}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="course-category"
                  className="text-sm font-medium"
                >
                  Category
                </label>
                <Select
                  items={CATEGORY_ITEMS}
                  value={category}
                  disabled={isPending}
                  onValueChange={(value) =>
                    setCategory(
                      (value ?? COURSE_CATEGORIES[0]) as CourseCategory,
                    )
                  }
                >
                  <SelectTrigger id="course-category" className="w-full">
                    <SelectValue placeholder="Choose a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Category</SelectLabel>
                      {CATEGORY_ITEMS.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="course-start-date"
                  className="text-sm font-medium"
                >
                  Start date
                </label>
                <Input
                  id="course-start-date"
                  type="date"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  disabled={isPending}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="course-price" className="text-sm font-medium">
                  Price (USD)
                </label>
                <Input
                  id="course-price"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                  placeholder="29.99"
                  disabled={isPending}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="course-capacity"
                  className="text-sm font-medium"
                >
                  Capacity (seats)
                </label>
                <Input
                  id="course-capacity"
                  type="number"
                  min="1"
                  step="1"
                  value={capacity}
                  onChange={(event) => setCapacity(event.target.value)}
                  placeholder="25"
                  disabled={isPending}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="course-image" className="text-sm font-medium">
                Cover image {course ? "(optional)" : ""}
              </label>
              <Input
                id="course-image"
                type="file"
                accept="image/*"
                onChange={(event) => setImage(event.target.files?.[0] ?? null)}
                disabled={isPending}
              />
              {course?.imageUrl && !image && (
                <p className="text-xs text-muted-foreground">
                  Keep the current image, or choose a new file to replace it.
                </p>
              )}
            </div>

            {formError && (
              <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {formError}
              </p>
            )}
          </div>

          <DialogFooter>
            <DialogClose
              render={
                <Button type="button" variant="outline" disabled={isPending}>
                  Cancel
                </Button>
              }
            />
            <Button type="submit" disabled={isPending}>
              {isPending && <Spinner />}
              {isPending
                ? "Saving..."
                : course
                  ? "Save changes"
                  : "Create course"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
