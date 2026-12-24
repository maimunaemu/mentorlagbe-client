import { Suspense } from "react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { Logo } from "@/components/brand/Logo";
import { SessionProvider } from "@/components/providers/SessionProvider";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "MentorLagbe — Smart Tuition & Mentorship",
    template: "%s | MentorLagbe",
  },
  description:
    "Find the right tutor or mentor, discover tuition opportunities, and grow through focused learning.",
};

function NavbarFallback() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-xl">
      <div className="container-shell flex min-h-18 items-center justify-between">
        <Logo />
        <span aria-hidden="true" className="h-9 w-28 animate-pulse rounded-xl bg-[var(--lavender)]" />
      </div>
    </header>
  );
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} h-full antialiased`}
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <Script id="theme-bootstrap" strategy="beforeInteractive">
          {`try {
            const savedTheme = localStorage.getItem("mentorlagbe-theme");
            if (savedTheme === "light" || savedTheme === "dark") {
              document.documentElement.dataset.theme = savedTheme;
            }
          } catch {
            document.documentElement.dataset.theme = "light";
          }`}
        </Script>
        <ThemeProvider>
          <ToastProvider>
            <SessionProvider>
              <Suspense fallback={<NavbarFallback />}>
                <Navbar />
              </Suspense>
              <div className="flex-1">{children}</div>
              <Suspense fallback={null}>
                <Footer />
              </Suspense>
            </SessionProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
