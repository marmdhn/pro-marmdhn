// Props for an element that appears once, when the page first opens.
export const entrance = (
  delay: number,
  from: { x?: number; y?: number } = { y: 28 },
) => ({
  initial: { opacity: 0, ...from },
  animate: { opacity: 1, x: 0, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});
