import type { ReactNode } from "react";
import PublicHeader from "@/components/modules/public/PublicHeader";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <PublicHeader />
      <div className="flex-1">{children}</div>
    </div>
  );
}
