import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "next-themes";
import VersionSwitcher from "@/components/VersionSwitcher";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MARMDHN — Software Developer",
    template: "%s — MARMDHN",
  },
  description:
    "Portfolio of Muhammad Akbar Ramadhan, a software developer focused on backend services, APIs, and full-stack web development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          <VersionSwitcher />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
