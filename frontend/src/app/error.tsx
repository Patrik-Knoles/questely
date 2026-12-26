"use client"; // Error boundaries must be Client Components

import PageShell from "@/components/PageShell";
import ErrorScreen from "@/components/ErrorScreen";

/** Runtime error in any page: same layout as the 404, with a retry. */
export default function Error({ unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  return (
    <PageShell>
      <ErrorScreen
        code="500"
        title={
          <>
            Something went <em className="text-jade not-italic">wrong</em>.
          </>
        }
        description="This page hit an error on our side. Try again, or head back home."
        retry={unstable_retry}
      />
    </PageShell>
  );
}
