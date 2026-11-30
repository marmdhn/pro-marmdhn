"use client";

import { ReactNode } from "react";
import { motion, MotionValue, useTransform } from "framer-motion";

interface LayerProps {
  /** Current scroll position, measured in steps (1 = one screen). */
  position: MotionValue<number>;
  /** The step at which this layer sits centered. */
  step: number;
  /** Vertical travel in px per step. Bigger values feel closer to the viewer. */
  depth: number;
  /** Horizontal travel in px per step. */
  drift?: number;
  /** How much the layer shrinks one step away, from 0 to 1. */
  zoom?: number;
  className?: string;
  children: ReactNode;
}

const Layer = ({
  position,
  step,
  depth,
  drift = 0,
  zoom = 0,
  className,
  children,
}: LayerProps) => {
  const y = useTransform(position, (value) => (step - value) * depth);
  const opacity = useTransform(position, (value) =>
    Math.max(0, 1 - Math.abs(step - value) * 1.5),
  );
  const x = useTransform(position, (value) => (step - value) * drift);
  const scale = useTransform(
    position,
    (value) => 1 - Math.min(Math.abs(step - value), 1) * zoom,
  );

  return (
    <motion.div style={{ x, y, scale, opacity }} className={className}>
      {children}
    </motion.div>
  );
};

export default Layer;
