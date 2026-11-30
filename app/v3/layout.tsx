import type { Metadata } from "next";

// v3 is still a prototype, so keep all of it out of search results.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function V3Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
