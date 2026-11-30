"use client";

import { ComponentProps, useRef } from "react";
import {
  motion,
  MotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

// How far from the cursor, in px, an item still grows.
const REACH = 100;

type DockItemProps = ComponentProps<typeof motion.button> & {
  /** Cursor height in the viewport, or Infinity when it is away. */
  pointerY: MotionValue<number>;
  /** Size multiplier for the item right under the cursor. */
  peak: number;
};

/**
 * A button that grows as the cursor nears it, like an icon in the macOS Dock.
 * It exposes the multiplier as the --m CSS variable. Children size themselves
 * from it, so growing items take real space and push their neighbors away.
 */
const DockItem = ({ pointerY, peak, style, ...props }: DockItemProps) => {
  const ref = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  const target = useTransform(pointerY, (y) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box || reducedMotion) return 1;
    const distance = Math.abs(y - (box.top + box.height / 2));
    if (distance >= REACH) return 1;
    // A cosine bell: full size under the cursor, easing out to nothing.
    return 1 + ((peak - 1) * (1 + Math.cos((Math.PI * distance) / REACH))) / 2;
  });
  const size = useSpring(target, { stiffness: 320, damping: 24, mass: 0.4 });

  return (
    <motion.button
      ref={ref}
      type="button"
      style={{ ...style, ["--m" as string]: size }}
      {...props}
    />
  );
};

export default DockItem;
