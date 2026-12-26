import PageShell from "@/components/PageShell";
import ErrorScreen from "@/components/ErrorScreen";

/** 404: inside the site shell, so header and footer show on missing pages too. */
export default function NotFound() {
  return (
    <PageShell>
      <ErrorScreen
        code="404"
        title={
          <>
            Page not <em className="text-jade not-italic">found</em>.
          </>
        }
        description="The page you’re looking for has moved or doesn’t exist."
      />
    </PageShell>
  );
}
