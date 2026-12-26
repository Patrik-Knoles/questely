import { LogoReveal } from "@/components/PageLoader";

/** Route-change loading state: the same glass reveal while the next page streams in. */
export default function Loading() {
  return <LogoReveal className="h-screen w-full" />;
}
