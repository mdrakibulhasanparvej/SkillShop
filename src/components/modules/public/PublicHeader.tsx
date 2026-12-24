"use client";

import Link from "next/link";
import ThemeToggleButton from "@/components/Buttons/ThemeToggleButton";
import Logo from "@/components/shared/Logo";
import { Button } from "@/components/ui/button";
import { useGetProfile } from "@/hooks";
import { roleDashboardPath } from "@/lib/auth-redirect";

/** Top bar for the public pages (home, course list, course details). */
export default function PublicHeader() {
  const { data } = useGetProfile();
  const profile = data?.data;

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="SkillShop home">
          <Logo />
        </Link>
        <nav className="ml-2 flex items-center gap-4 text-sm font-medium">
          <Link
            href="/courses"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Courses
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggleButton />
          {profile ? (
            <Button render={<Link href={roleDashboardPath(profile.role)} />}>
              Dashboard
            </Button>
          ) : (
            <>
              <Button variant="ghost" render={<Link href="/login" />}>
                Login
              </Button>
              <Button render={<Link href="/register" />}>Register</Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
