import { IconArrowRight, IconSchool } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
      <span className="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
        <IconSchool className="size-4 text-primary" aria-hidden="true" />
        SkillShop workshops
      </span>
      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
        Short, practical workshops. Book a seat and learn something new.
      </h1>
      <p className="max-w-2xl text-base leading-7 text-muted-foreground">
        Browse paid workshops in web development, design, data science,
        marketing and business. Instructors create workshops and manage seats;
        students enroll, pay securely and track their progress.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button
          size="lg"
          render={
            <Link href="/courses">
              Browse courses
              <IconArrowRight aria-hidden="true" />
            </Link>
          }
        />
        <Button
          size="lg"
          variant="outline"
          render={<Link href="/register">Create an account</Link>}
        />
      </div>
    </section>
  );
}
