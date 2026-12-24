import { Suspense } from "react";
import PaymentSuccess from "@/components/modules/payment/PaymentSuccess";
import { Spinner } from "@/components/ui/spinner";

export default function PaymentSuccessPage() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-muted px-4 py-10">
      <Suspense fallback={<Spinner className="size-8" />}>
        <PaymentSuccess />
      </Suspense>
    </main>
  );
}
