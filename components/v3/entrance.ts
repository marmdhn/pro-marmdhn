import { CSSProperties } from "react";

/**
 * Style for an element that appears once, when the page first opens. Pair it
 * with the "enter" class from globals.css. This is plain CSS on purpose: the
 * server-rendered text can show right away, without waiting for JavaScript.
 */
export const entrance = (
  delay: number,
  from: { x?: number; y?: number } = { y: 28 },
) =>
  ({
    animationDelay: `${delay}s`,
    "--enter-x": `${from.x ?? 0}px`,
    "--enter-y": `${from.y ?? 0}px`,
  }) as CSSProperties;
