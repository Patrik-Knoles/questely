import type { Metadata } from "next";
import ClickSpark from "@/components/ClickSpark";
import Toaster from "@/components/Toaster";
import PageLoader from "@/components/PageLoader";
import BookingModal from "@/components/BookingModal";
import "goey-toast/styles.css";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { pageMeta, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta("/", {
    title: "Questely: Engineering your next move.",
    description:
      "Questely builds software, brand identity, and ongoing operational support for growing businesses.",
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // Browser extensions (e.g. QuillBot: data-qb-installed) add attributes to <html> before hydration.
      suppressHydrationWarning
      className={`${fontVariables} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ClickSpark className="relative flex min-h-full flex-1 flex-col">{children}</ClickSpark>
        <Toaster />
        <PageLoader />
        <BookingModal />
        {/* Without JS the loader could never be dismissed. */}
        <noscript>
          <style>{"#page-loader{display:none}"}</style>
        </noscript>

        {/* Below 320px the layout has no room to render usably — glass-blur
            the page and swap in an explanatory message instead. */}
        <div className="fixed inset-0 z-[999] hidden max-[320px]:flex items-center justify-center bg-white/40 p-6 text-center backdrop-blur-xl">
          <div>
            <p className="font-bold text-forest-black">
              Can not be viewed on this device, use a different device
            </p>
            <p className="mt-1 text-sm text-charcoal/60">Due to resolution size</p>
          </div>
        </div>
      </body>
    </html>
  );
}
