"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, Transition, useReducedMotion } from "framer-motion";
import { useHasMounted } from "@/lib/useHasMounted";

// Newest first.
const SITES = [
  { label: "v3", href: "/" },
  { label: "v2", href: "/v2" },
  { label: "v1", href: "/v1" },
];

// Offsets of the two other balls from the center of the main one, in px.
const SLOTS = [
  { x: -30, y: -108 },
  { x: -108, y: -30 },
];

// Everything outside /v1 and /v2 belongs to v3, which lives at the root.
const versionOf = (pathname: string) =>
  /^\/(v1|v2)(\/|$)/.exec(pathname)?.[1] ?? "v3";

// All balls are positioned from this point inside the 200px square.
const CENTER = 52; // distance from the right and bottom edges
const MAIN = 56;
const SMALL = 48;
const STRAND = 12;

const at = (size: number) => ({
  width: size,
  height: size,
  right: CENTER - size / 2,
  bottom: CENTER - size / 2,
});

// Floating button shown on every page. It names the current version and splits
// into the other two, which stay tied to it by a gooey strand.
const VersionSwitcher = () => {
  const [open, setOpen] = useState(false);
  const current = versionOf(usePathname());
  const hasMounted = useHasMounted();
  const reducedMotion = useReducedMotion();
  const still = hasMounted && Boolean(reducedMotion);

  const others = SITES.filter((site) => site.label !== current).map(
    (site, index) => ({ ...site, ...SLOTS[index] }),
  );
  // v1 has its own navigation bar along the bottom of small screens.
  const position =
    current === "v1" ? "bottom-[68px] md:bottom-3" : "bottom-0 md:bottom-3";

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  const spring = (index: number): Transition =>
    still
      ? { duration: 0 }
      : {
          type: "spring",
          stiffness: 170,
          damping: 15,
          delay: open ? index * 0.07 : 0,
        };

  return (
    <div
      className={`pointer-events-none fixed right-0 z-[60] h-[200px] w-[200px] font-calibre md:right-3 ${position}`}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      {/* Keeps the menu open while the mouse crosses between the balls. */}
      <span
        aria-hidden="true"
        className={`absolute bottom-0 right-0 h-[170px] w-[170px] rounded-tl-full ${
          open ? "pointer-events-auto" : ""
        }`}
      />

      {/* Blur, then sharpen the alpha: nearby shapes melt into each other. */}
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <filter id="version-goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
          <feColorMatrix
            in="blur"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
          />
        </filter>
      </svg>

      {/* Shapes only. Text sits in a separate layer so it stays sharp. */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ filter: "url(#version-goo)" }}
      >
        <span
          className="absolute rounded-full bg-primary"
          style={at(MAIN)}
        />
        {others.map((version, index) => (
          <div key={version.label}>
            <motion.span
              className="absolute origin-left bg-primary"
              style={{
                height: STRAND,
                left: 200 - CENTER,
                bottom: CENTER - STRAND / 2,
                rotate: (Math.atan2(version.y, version.x) * 180) / Math.PI,
              }}
              initial={false}
              animate={{
                width: open ? Math.hypot(version.x, version.y) : 0,
              }}
              transition={spring(index)}
            />
            <motion.span
              className="absolute rounded-full bg-primary"
              style={at(SMALL)}
              initial={false}
              animate={{
                x: open ? version.x : 0,
                y: open ? version.y : 0,
                scale: open ? 1 : 0.6,
              }}
              transition={spring(index)}
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Switch to another version"
        aria-expanded={open}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setOpen(true);
        }}
        // Keyboard focus opens it. A tap also focuses, so that is ignored here.
        onFocus={(event) => {
          if (event.target.matches(":focus-visible")) setOpen(true);
        }}
        onClick={() => {
          // With a mouse, hovering has already opened it.
          const hovers = window.matchMedia("(hover: hover)").matches;
          setOpen((wasOpen) => (hovers ? true : !wasOpen));
        }}
        className="pointer-events-auto absolute flex items-center justify-center rounded-full text-lg font-bold text-neutral-950 hover:cursor-pointer"
        style={at(MAIN)}
      >
        <span className="pt-1 leading-none">{current}</span>
      </button>

      <div inert={!open}>
        {others.map((version, index) => (
          <motion.div
            key={version.label}
            className="absolute"
            style={at(SMALL)}
            initial={false}
            animate={{
              x: open ? version.x : 0,
              y: open ? version.y : 0,
              opacity: open ? 1 : 0,
            }}
            transition={spring(index)}
          >
            <Link
              href={version.href}
              aria-label={`Go to ${version.label}`}
              // This button outlives page changes, so close it on the way out.
              onClick={() => setOpen(false)}
              className={`flex h-full w-full items-center justify-center rounded-full text-base font-bold text-neutral-950 hover:bg-neutral-950 hover:text-primary transition-colors duration-200 ${
                open ? "pointer-events-auto" : ""
              }`}
            >
              <span className="pt-1 leading-none">{version.label}</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default VersionSwitcher;
