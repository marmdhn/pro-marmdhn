"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { entrance } from "@/components/v3/entrance";
import { Flight } from "@/components/v3/useStepScroll";

interface BackdropProps {
  position: MotionValue<number>;
  flight: MotionValue<Flight | null>;
  word: string;
  start: number;
  count: number;
  still: boolean;
}

// Giant section name that stays put across its sub-slides and drifts sideways.
const Backdrop = ({
  position,
  flight,
  word,
  start,
  count,
  still,
}: BackdropProps) => {
  const end = start + count - 1;
  const middle = (start + end) / 2;

  const xAt = (value: number) => (still ? 0 : (middle - value) * 120);
  const opacityAt = (value: number) => {
    const outside = Math.max(start - value, value - end, 0);
    return Math.max(0, 1 - outside * 1.8);
  };

  // During a jump, blend straight between its two ends. Sections in between
  // are invisible at both, so they never flash past.
  const follow = (at: (value: number) => number) => () => {
    const scrolled = position.get();
    const jump = flight.get();
    if (!jump) return at(scrolled);
    return at(jump.from) + (at(jump.to) - at(jump.from)) * jump.progress;
  };

  const x = useTransform(follow(xAt));
  const opacity = useTransform(follow(opacityAt));

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, opacity }}
      className="pointer-events-none absolute inset-0 flex items-end justify-center pb-[4vh] select-none"
    >
      <motion.span
        {...entrance(0.3, { x: 240 })}
        className="whitespace-nowrap text-[24vw] font-bold leading-none text-ink-ghost/30"
      >
        {word}
      </motion.span>
    </motion.div>
  );
};

export default Backdrop;
