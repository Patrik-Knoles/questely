"use client"; // Error boundaries must be Client Components

import ErrorScreen from "@/components/ErrorScreen";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";

/** Crash in the root layout itself: replaces the whole document, so it brings
 * its own <html>/<body>, styles and brand fonts. No header/footer, they may be what broke. */
export default function GlobalError({ unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  return (
    <html lang="en" className={`${fontVariables} antialiased`}>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-white text-forest-black">
        <title>Something went wrong | Questely</title>
        <ErrorScreen
          code="500"
          title={
            <>
              Something went <em className="text-jade not-italic">wrong</em>.
            </>
          }
          description="Questely didn’t load properly. Try again, or head back home."
          retry={unstable_retry}
        />
      </body>
    </html>
  );
}
