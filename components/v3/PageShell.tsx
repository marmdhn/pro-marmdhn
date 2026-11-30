"use client";

import { ReactNode } from "react";
import Link from "next/link";
import {
  motion,
  MotionConfig,
  useScroll,
  useTransform,
} from "framer-motion";
import MarLogo from "@/components/MarLogo";
import ThemeToggle from "@/components/ThemeToggle";

interface PageShellProps {
  /** Giant background word, matching the section names on the v3 home. */
  word: string;
  action?: ReactNode;
  children: ReactNode;
}

// Frame for the v3 sub-pages. They scroll normally, with a light parallax.
const PageShell = ({ word, action, children }: PageShellProps) => {
  const { scrollY } = useScroll();
  const x = useTransform(scrollY, (value) => value * -0.35);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh bg-surface text-ink font-calibre">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 flex items-end justify-center overflow-hidden pb-[4vh] select-none"
        >
          <motion.span
            style={{ x }}
            className="whitespace-nowrap text-[24vw] font-bold leading-none text-ink-ghost/20"
          >
            {word}
          </motion.span>
        </div>

        <header className="sticky top-0 z-30 flex h-20 items-center justify-between bg-surface/80 px-6 backdrop-blur-sm md:px-10">
          <Link
            href="/v3"
            aria-label="Back to home"
            className="hover:text-primary transition-colors duration-200"
          >
            <MarLogo className="h-7 w-auto" />
          </Link>
          <div className="flex items-center gap-4 md:gap-6">
            <Link
              href="/v3"
              className="text-sm text-ink-faint hover:text-primary transition-colors duration-200"
            >
              Home
            </Link>
            <ThemeToggle />
            {action}
          </div>
        </header>

        <main className="relative z-10">{children}</main>
      </div>
    </MotionConfig>
  );
};

export default PageShell;
