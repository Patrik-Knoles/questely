import { Plus_Jakarta_Sans, JetBrains_Mono, Inter } from "next/font/google";

/* Brand fonts, shared by the root layout and global-error.tsx (which replaces
   the layout when it crashes, so it has to load them itself). */

// Display headline font — DESIGN.md: H1s and one-line section theses ONLY.
export const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["700", "800"],
});

// UI/mono font — DESIGN.md: nav labels, pricing, case-study meta rows.
export const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

// Fallback body font (Satoshi, the primary choice, isn't on Google Fonts —
// loaded via Fontshare <link> below; Inter covers any load delay/failure).
export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

/** All font CSS variables, for the <html> className. */
export const fontVariables = `${plusJakarta.variable} ${jetbrainsMono.variable} ${inter.variable}`;
