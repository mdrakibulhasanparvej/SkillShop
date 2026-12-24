"use client";
import { IconLogout } from "@tabler/icons-react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import type { FetchError } from "ofetch";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks";
import triggerToast from "@/utils/triggerToast";

export default function LogoutButton() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { mutate: logout, isPending } = useLogout();

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        // clear every cached private query (profile, dashboards...) so the next
        // user never sees stale data from the previous session
        queryClient.clear();
        triggerToast({
          type: "success",
          title: "Logged out",
          description: "You have been logged out successfully.",
        });
        router.replace("/login");
        router.refresh();
      },
      onError: (error: FetchError) => {
        const message = error.data?.message;
        triggerToast({
          type: "error",
          title: "Logout failed",
          description: message || "An error occurred while logging out.",
        });
      },
    });
  };

  return (
    <Button
      onClick={handleLogout}
      disabled={isPending}
      type="button"
      variant="ghost"
      className="w-full justify-start text-red-600 border-red-600 hover:bg-red-600 hover:text-white dark:hover:bg-red-600"
    >
      <IconLogout aria-hidden="true" />
      {isPending ? "Logging out..." : "Log out"}
    </Button>
  );
}
