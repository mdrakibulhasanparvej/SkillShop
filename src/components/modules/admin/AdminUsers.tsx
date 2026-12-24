"use client";

import { IconRefresh, IconUsers } from "@tabler/icons-react";
import type { FetchError } from "ofetch";
import { useState } from "react";
import MyPagination from "@/components/shared/Pagination";
import SearchInput from "@/components/shared/SearchInput";
import TableSkeleton from "@/components/shared/TableSkeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetAdminUsers, useUpdateAdminUser } from "@/hooks";
import useDebounce from "@/hooks/debounce.hook";
import type {
  AdminUpdateUserPayload,
  AdminUser,
  AdminUsersQuery,
  Role,
} from "@/types";
import formatDate from "@/utils/formatDate";
import getInitials from "@/utils/getInitials";
import triggerToast from "@/utils/triggerToast";

const PAGE_SIZE = 10;

const ROLE_LABELS: Record<Role, string> = {
  ADMIN: "Admin",
  STUDENT: "Student",
  INSTRUCTOR: "Instructor",
};

type RoleFilter = "ALL" | Role;
type StatusFilter = "ALL" | "ACTIVE" | "BLOCKED";

const ROLE_FILTER_ITEMS = [
  { label: "All roles", value: "ALL" },
  { label: "Student", value: "STUDENT" },
  { label: "Instructor", value: "INSTRUCTOR" },
  { label: "Admin", value: "ADMIN" },
];

const STATUS_FILTER_ITEMS = [
  { label: "All statuses", value: "ALL" },
  { label: "Active", value: "ACTIVE" },
  { label: "Blocked", value: "BLOCKED" },
];

const ROLE_ITEMS = [
  { label: "Student", value: "STUDENT" },
  { label: "Instructor", value: "INSTRUCTOR" },
  { label: "Admin", value: "ADMIN" },
];

export default function AdminUsers() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 400);
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("ALL");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [page, setPage] = useState(1);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const query: AdminUsersQuery = {
    search: debouncedSearch.trim() || undefined,
    role: roleFilter === "ALL" ? undefined : roleFilter,
    isBlocked:
      statusFilter === "ALL"
        ? undefined
        : statusFilter === "BLOCKED"
          ? "true"
          : "false",
    page,
    limit: PAGE_SIZE,
  };

  const { data, isPending, isError, isFetching, refetch } =
    useGetAdminUsers(query);
  const { mutate: updateUser } = useUpdateAdminUser();

  const users = data?.data ?? [];
  const meta = data?.meta;

  const handleUpdate = (user: AdminUser, payload: AdminUpdateUserPayload) => {
    setUpdatingId(user.id);

    updateUser(
      { userId: user.id, payload },
      {
        onSuccess: (res) => {
          if (!res.success) {
            triggerToast({
              type: "error",
              title: "Update failed",
              description: res.message || "Could not update the user.",
            });
            return;
          }

          if (payload.role !== undefined) {
            triggerToast({
              type: "success",
              title: "Role updated",
              description: `${user.name} is now ${ROLE_LABELS[payload.role]}.`,
            });
            return;
          }

          triggerToast({
            type: "success",
            title: payload.isBlocked ? "User blocked" : "User unblocked",
            description: payload.isBlocked
              ? `${user.name} can no longer sign in or use private APIs.`
              : `${user.name} can sign in again.`,
          });
        },
        onError: (error: FetchError) => {
          triggerToast({
            type: "error",
            title: "Update failed",
            description:
              error.data?.message || "Could not update the user. Try again.",
          });
        },
        onSettled: () => setUpdatingId(null),
      },
    );
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted-foreground">Admin · User management</p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Users
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Search all accounts, change roles and block or unblock users. Changes
          apply immediately to existing sessions.
        </p>
      </div>

      {/* filters — all applied on the server */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:max-w-sm sm:flex-1">
          <SearchInput
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search by name or email"
            aria-label="Search users"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <Select
            items={ROLE_FILTER_ITEMS}
            value={roleFilter}
            onValueChange={(value) => {
              setRoleFilter((value ?? "ALL") as RoleFilter);
              setPage(1);
            }}
          >
            <SelectTrigger className="w-[150px]" aria-label="Filter by role">
              <SelectValue placeholder="All roles" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Role</SelectLabel>
                {ROLE_FILTER_ITEMS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select
            items={STATUS_FILTER_ITEMS}
            value={statusFilter}
            onValueChange={(value) => {
              setStatusFilter((value ?? "ALL") as StatusFilter);
              setPage(1);
            }}
          >
            <SelectTrigger className="w-[160px]" aria-label="Filter by status">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Status</SelectLabel>
                {STATUS_FILTER_ITEMS.map((item) => (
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
        <TableSkeleton columns={5} rows={6} />
      ) : isError ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <p className="font-medium">Could not load users</p>
            <p className="text-sm text-muted-foreground">
              Something went wrong while loading the user list. Try again.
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
      ) : (
        <>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              {meta
                ? `${meta.dataCount ?? 0} user${meta.dataCount === 1 ? "" : "s"} found`
                : ""}
            </span>
            {isFetching && <span>Refreshing...</span>}
          </div>

          <div className="overflow-x-auto rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-32 text-center">
                      <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <IconUsers className="size-8" aria-hidden="true" />
                        <p className="text-sm">
                          No users match your search and filters.
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  users.map((user) => {
                    const locked = user.isSelf || user.isProtected;
                    const rowBusy = updatingId === user.id;
                    const lockLabel = user.isSelf
                      ? "You"
                      : user.isProtected
                        ? "Seeded admin"
                        : null;

                    return (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="size-9">
                              <AvatarImage
                                src={user.avatarUrl ?? undefined}
                                alt={user.name}
                              />
                              <AvatarFallback>
                                {getInitials(user.name)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="truncate font-medium">
                                  {user.name}
                                </span>
                                {lockLabel && (
                                  <span className="rounded-full border px-1.5 py-0.5 text-[10px] text-muted-foreground">
                                    {lockLabel}
                                  </span>
                                )}
                              </div>
                              <p className="truncate text-xs text-muted-foreground">
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </TableCell>

                        <TableCell>
                          <Select
                            items={ROLE_ITEMS}
                            value={user.role}
                            disabled={locked || rowBusy}
                            onValueChange={(value) => {
                              if (value && value !== user.role) {
                                handleUpdate(user, { role: value as Role });
                              }
                            }}
                          >
                            <SelectTrigger
                              size="sm"
                              className="w-[130px]"
                              aria-label={`Role for ${user.name}`}
                              title={
                                locked
                                  ? "The seeded admin and your own account cannot be demoted"
                                  : undefined
                              }
                            >
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectLabel>Role</SelectLabel>
                                {ROLE_ITEMS.map((item) => (
                                  <SelectItem
                                    key={item.value}
                                    value={item.value}
                                  >
                                    {item.label}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </TableCell>

                        <TableCell>
                          <span
                            className={
                              user.isBlocked
                                ? "inline-flex rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive"
                                : "inline-flex rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400"
                            }
                          >
                            {user.isBlocked ? "Blocked" : "Active"}
                          </span>
                        </TableCell>

                        <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                          {formatDate(user.createdAt)}
                        </TableCell>

                        <TableCell className="text-right">
                          <Button
                            type="button"
                            size="sm"
                            variant={user.isBlocked ? "outline" : "destructive"}
                            disabled={locked || rowBusy}
                            title={
                              locked
                                ? "The seeded admin and your own account cannot be blocked"
                                : undefined
                            }
                            onClick={() =>
                              handleUpdate(user, {
                                isBlocked: !user.isBlocked,
                              })
                            }
                          >
                            {rowBusy
                              ? "Saving..."
                              : user.isBlocked
                                ? "Unblock"
                                : "Block"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>

          <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
            <p className="text-xs text-muted-foreground">
              {meta
                ? `Page ${meta.page ?? page} of ${meta.totalPages ?? 1}`
                : ""}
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
