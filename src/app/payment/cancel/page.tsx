import { Suspense } from "react";
import PaymentCancel from "@/components/modules/payment/PaymentCancel";
import { Spinner } from "@/components/ui/spinner";

export default function PaymentCancelPage() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-muted px-4 py-10">
      <Suspense fallback={<Spinner className="size-8" />}>
        <PaymentCancel />
      </Suspense>
    </main>
  );
}
