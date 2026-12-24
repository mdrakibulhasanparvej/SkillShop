import Image from "next/image";
import Link from "next/link";
import type { Course } from "@/types";
import formatDate from "@/utils/formatDate";

export default function CourseCard({ course }: { course: Course }) {
  const seatsLeft = Math.max(course.capacity - course.seatsTaken, 0);

  return (
    <Link
      href={`/courses/${course.id}`}
      className="flex flex-col overflow-hidden rounded-lg border bg-card transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-video w-full bg-muted">
        {course.imageUrl ? (
          <Image
            src={course.imageUrl}
            alt={course.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-gradient-to-br from-primary/15 to-primary/5 text-sm font-medium text-primary">
            {course.category}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-muted px-2 py-0.5 font-medium text-muted-foreground">
            {course.category}
          </span>
          <span className="font-semibold text-foreground">
            ${Number(course.price).toFixed(2)}
          </span>
        </div>
        <h2 className="line-clamp-2 font-semibold leading-snug">
          {course.title}
        </h2>
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {course.description}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-muted-foreground">
          <span>{course.instructor.name}</span>
          <span>{formatDate(course.startDate)}</span>
        </div>
        <p
          className={
            seatsLeft === 0
              ? "text-xs font-medium text-destructive"
              : "text-xs font-medium text-emerald-700 dark:text-emerald-400"
          }
        >
          {seatsLeft === 0
            ? "Sold out"
            : `${seatsLeft} of ${course.capacity} seats left`}
        </p>
      </div>
    </Link>
  );
}
