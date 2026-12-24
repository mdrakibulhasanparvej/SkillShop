"use client";

import { IconRefresh, IconSearch } from "@tabler/icons-react";
import { useState } from "react";
import MyPagination from "@/components/shared/Pagination";
import SearchInput from "@/components/shared/SearchInput";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetCourses } from "@/hooks";
import useDebounce from "@/hooks/debounce.hook";
import {
  COURSE_CATEGORIES,
  type CourseCategory,
  type CourseListQuery,
  type CourseSort,
} from "@/types";
import CourseCard from "./CourseCard";

const PAGE_SIZE = 9;

const SORT_ITEMS = [
  { label: "Newest", value: "newest" },
  { label: "Price: low to high", value: "price_asc" },
  { label: "Price: high to low", value: "price_desc" },
  { label: "Starting soon", value: "start_date" },
];

const CATEGORY_ITEMS = [
  { label: "All categories", value: "ALL" },
  ...COURSE_CATEGORIES.map((category) => ({
    label: category,
    value: category,
  })),
];

export default function CourseCatalog() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 400);
  const [category, setCategory] = useState<"ALL" | CourseCategory>("ALL");
  const [sort, setSort] = useState<CourseSort>("newest");
  const [page, setPage] = useState(1);

  const query: CourseListQuery = {
    search: debouncedSearch.trim() || undefined,
    category: category === "ALL" ? undefined : category,
    sort,
    page,
    limit: PAGE_SIZE,
  };

  const { data, isPending, isError, isFetching, refetch } =
    useGetCourses(query);
  const courses = data?.data ?? [];
  const meta = data?.meta;

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Workshops
        </h1>
        <p className="text-sm text-muted-foreground">
          Short, practical workshops. Find one, book a seat and learn something
          new.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:max-w-sm sm:flex-1">
          <SearchInput
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search workshops..."
            aria-label="Search courses"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Select
            items={CATEGORY_ITEMS}
            value={category}
            onValueChange={(value) => {
              setCategory((value ?? "ALL") as "ALL" | CourseCategory);
              setPage(1);
            }}
          >
            <SelectTrigger
              className="w-[190px]"
              aria-label="Filter by category"
            >
              <SelectValue placeholder="All categories" />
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

          <Select
            items={SORT_ITEMS}
            value={sort}
            onValueChange={(value) => {
              setSort((value ?? "newest") as CourseSort);
              setPage(1);
            }}
          >
            <SelectTrigger className="w-[190px]" aria-label="Sort courses">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Sort by</SelectLabel>
                {SORT_ITEMS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>

      {isPending ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: PAGE_SIZE }).map((_, index) => (
            <div
              key={`course-skeleton-${index}`}
              className="overflow-hidden rounded-lg border"
            >
              <Skeleton className="aspect-video w-full" />
              <div className="flex flex-col gap-2 p-4">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-28" />
              </div>
            </div>
          ))}
        </div>
      ) : isError ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <p className="font-medium">Could not load workshops</p>
            <p className="text-sm text-muted-foreground">
              Something went wrong while loading the catalog. Please try again.
            </p>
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
          <CardContent className="flex flex-col items-center gap-2 py-12 text-center text-muted-foreground">
            <IconSearch className="size-8" aria-hidden="true" />
            <p className="font-medium text-foreground">No workshops found</p>
            <p className="text-sm">Try a different search or category.</p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              {meta?.dataCount ?? 0} workshop
              {(meta?.dataCount ?? 0) === 1 ? "" : "s"}
            </span>
            {isFetching && <span>Refreshing...</span>}
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Page {meta?.page ?? page} of {meta?.totalPages ?? 1}
            </p>
            <MyPagination
              totalPages={meta?.totalPages ?? 1}
              page={page}
              handlePageChange={setPage}
            />
          </div>
        </>
      )}
    </section>
  );
}
