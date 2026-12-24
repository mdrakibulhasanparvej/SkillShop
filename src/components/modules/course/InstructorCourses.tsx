"use client";

import {
  IconBook,
  IconPencil,
  IconPlus,
  IconRefresh,
  IconTrash,
} from "@tabler/icons-react";
import type { FetchError } from "ofetch";
import { useState } from "react";
import TableSkeleton from "@/components/shared/TableSkeleton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDeleteCourse, useGetMyCourses } from "@/hooks";
import type { Course } from "@/types";
import formatDate from "@/utils/formatDate";
import triggerToast from "@/utils/triggerToast";
import CourseFormDialog from "./CourseFormDialog";

/** Instructor "My courses" section: list, create, edit, delete. */
export default function InstructorCourses() {
  const { data, isPending, isError, refetch } = useGetMyCourses();
  const { mutate: deleteCourse, isPending: deleting } = useDeleteCourse();
  const [formOpen, setFormOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | undefined>(
    undefined,
  );
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const courses = data?.data ?? [];

  const openCreate = () => {
    setEditingCourse(undefined);
    setFormOpen(true);
  };

  const openEdit = (course: Course) => {
    setEditingCourse(course);
    setFormOpen(true);
  };

  const handleDelete = (course: Course) => {
    setDeletingId(course.id);
    deleteCourse(course.id, {
      onSuccess: (res) => {
        triggerToast({
          type: "success",
          title: "Course deleted",
          description: res.message || `${course.title} was deleted.`,
        });
      },

      onError: (error: FetchError) => {
        triggerToast({
          type: "error",
          title: "Could not delete course",
          description:
            error.data?.message || "Something went wrong. Please try again.",
        });
      },
      onSettled: () => setDeletingId(null),
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">My courses</h2>
          <p className="text-sm text-muted-foreground">
            Create workshops, update their details and manage capacity.
          </p>
        </div>
        <Button type="button" onClick={openCreate}>
          <IconPlus aria-hidden="true" />
          Create course
        </Button>
      </div>

      {isPending ? (
        <TableSkeleton columns={5} rows={4} />
      ) : isError ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <p className="font-medium">Could not load your courses</p>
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
      ) : courses.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-10 text-center text-muted-foreground">
            <IconBook className="size-8" aria-hidden="true" />
            <p className="font-medium text-foreground">
              You haven&apos;t created any courses yet
            </p>
            <p className="text-sm">
              Create your first workshop to start receiving enrollments.
            </p>
            <Button type="button" className="mt-2" onClick={openCreate}>
              <IconPlus aria-hidden="true" />
              Create course
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Seats</TableHead>
                <TableHead>Starts</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell>
                    <div className="min-w-0">
                      <p className="font-medium">{course.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {course.category}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    ${Number(course.price).toFixed(2)}
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    {course.seatsTaken} / {course.capacity}
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                    {formatDate(course.startDate)}
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={deleting && deletingId === course.id}
                        onClick={() => openEdit(course)}
                      >
                        <IconPencil aria-hidden="true" />
                        Edit
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        disabled={deleting && deletingId === course.id}
                        onClick={() => handleDelete(course)}
                      >
                        <IconTrash aria-hidden="true" />
                        {deleting && deletingId === course.id
                          ? "Deleting..."
                          : "Delete"}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {formOpen && (
        <CourseFormDialog
          key={editingCourse?.id ?? "new-course"}
          course={editingCourse}
          open={formOpen}
          onOpenChange={(open) => {
            setFormOpen(open);
            if (!open) {
              setEditingCourse(undefined);
            }
          }}
        />
      )}
    </div>
  );
}
