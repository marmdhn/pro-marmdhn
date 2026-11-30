import { ReactNode } from "react";
import Link from "next/link";

interface PillButtonProps {
  href: string;
  icon: ReactNode;
  download?: boolean;
  children: ReactNode;
}

// The main call to action in v3: solid accent, icon chip, and a passing sheen.
// Light mode uses a deeper teal so that the white label stays readable.
const PillButton = ({ href, icon, download, children }: PillButtonProps) => (
  <Link
    href={href}
    download={download}
    className="group relative inline-flex h-11 w-fit items-center gap-3 overflow-hidden rounded-full bg-[#0f766e] dark:bg-primary pl-5 pr-1.5 text-white dark:text-neutral-950 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/50 hover:-translate-y-0.5 transition duration-200"
  >
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full animate-sheen bg-gradient-to-r from-transparent via-white/30 dark:via-white/60 to-transparent"
    />
    {/* Calibre sits high in its line box, so nudge it down to look centered. */}
    <span className="relative whitespace-nowrap pt-[5px] text-base font-bold leading-none">
      {children}
    </span>
    <span
      aria-hidden="true"
      className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0f766e] dark:bg-neutral-950 dark:text-primary transition-transform duration-300 group-hover:rotate-45"
    >
      {icon}
    </span>
  </Link>
);

export default PillButton;
