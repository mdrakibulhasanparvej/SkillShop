import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-xs font-semibold tracking-[0.18em] text-primary uppercase">
        SkillShop
      </p>
      <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
        Short, practical workshops. Book a seat and learn something new.
      </h1>
      <p className="max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
        SkillShop is being converted from the old workspace app. The public
        catalog, course pages and role dashboards are on the way.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/login"
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
        >
          Login
        </Link>
        <Link
          href="/registration"
          className="inline-flex min-h-11 items-center justify-center rounded-md border px-5 text-sm font-medium transition-colors hover:bg-muted"
        >
          Create account
        </Link>
      </div>
    </main>
  );
}
