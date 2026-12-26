import Header from "./Header";
import Footer from "./Footer";
import ScrollButton from "./ScrollButton";

/** Shared wrapper for every non-home page — Header/Footer/scroll button repeat
 * identically across ~12 routes, real duplication worth cutting. Adds
 * top padding so content clears the fixed navbar (see Header.tsx). The
 * white bg matters: the footer is fixed behind the page (Footer.tsx), so a
 * transparent main let it show through the padding under a short header. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="bg-white pt-20 sm:pt-24 lg:pt-28">{children}</main>
      <Footer />
      <ScrollButton />
    </>
  );
}
