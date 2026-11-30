"use client";

import { useCallback, useEffect, useRef } from "react";
import {
  animate,
  AnimationPlaybackControls,
  useMotionValue,
} from "framer-motion";

// Wheel distance (px) after which a swipe carries on to the next step.
const COMMIT_DISTANCE = 90;
// Silence (ms) that ends a wheel gesture.
const IDLE_MS = 140;
const GLIDE_SECONDS = 1.1;

/** A transition straight between two steps that are not neighbors. */
export interface Flight {
  from: number;
  to: number;
  /** 0 at the start, 1 on arrival. */
  progress: number;
}

/**
 * Drives a CSS-snapping scroller. Wheel and trackpad movement is applied live,
 * so content follows even a small swipe, then glides on to the neighboring step
 * or settles back. Touch scrolling is left to the browser.
 */
export const useStepScroll = (count: number, instant: boolean) => {
  const scroller = useRef<HTMLDivElement>(null);
  const target = useRef(0);
  const glide = useRef<AnimationPlaybackControls | null>(null);
  const flight = useMotionValue<Flight | null>(null);

  const stop = useCallback(() => {
    glide.current?.stop();
    glide.current = null;
    flight.set(null);
  }, [flight]);

  const goTo = useCallback(
    (step: number) => {
      const node = scroller.current;
      if (!node) return;
      stop();
      target.current = Math.min(Math.max(step, 0), count - 1);
      const top = target.current * node.clientHeight;

      // Snapping would fight every in-between frame, so it is off while moving.
      node.style.scrollSnapType = "none";
      const finish = () => {
        node.scrollTop = top;
        node.style.scrollSnapType = "";
        glide.current = null;
        flight.set(null);
      };

      if (instant) return finish();

      const timing = {
        duration: GLIDE_SECONDS,
        ease: [0.33, 0.5, 0.2, 1] as const,
        onComplete: finish,
      };
      const from = Math.round(node.scrollTop / node.clientHeight);
      const to = target.current;

      // Scrolling a long way would flash every step in between. Instead, move
      // the scroller at once and animate only the two ends.
      if (Math.abs(to - from) > 1) {
        flight.set({ from, to, progress: 0 });
        node.scrollTop = top;
        glide.current = animate(0, 1, {
          ...timing,
          onUpdate: (progress) => flight.set({ from, to, progress }),
        });
        return;
      }

      glide.current = animate(node.scrollTop, top, {
        ...timing,
        onUpdate: (value) => {
          node.scrollTop = value;
        },
      });
    },
    [count, instant, stop, flight],
  );

  const stepBy = useCallback(
    (direction: number) => {
      const node = scroller.current;
      if (!node) return;
      // While gliding, count from where we are headed, not where we are.
      const from = glide.current
        ? target.current
        : Math.round(node.scrollTop / node.clientHeight);
      goTo(from + direction);
    },
    [goTo],
  );

  useEffect(() => {
    const node = scroller.current;
    if (!node) return;

    let travelled = 0;
    let origin = 0;
    let dragging = false;
    let committed = 0; // direction of the swipe already sent onward, or 0
    let committedAt = 0;
    let lastTime = 0;
    let lastSize = 0;
    let idle: number | undefined;

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return; // pinch to zoom
      event.preventDefault();

      const delta = event.deltaY * (event.deltaMode === 1 ? 32 : 1);
      if (delta === 0) return;
      const size = Math.abs(delta);
      const paused = event.timeStamp - lastTime > IDLE_MS;
      // Momentum only ever slows down, so speeding up means a new swipe.
      const pushedAgain =
        event.timeStamp - committedAt > 350 && size > lastSize * 1.3 + 6;
      const reversed = Math.sign(delta) !== committed;
      lastTime = event.timeStamp;
      lastSize = size;

      if (committed) {
        // Swallow the leftover momentum of the swipe that was already used.
        if (!paused && !pushedAgain && !reversed) return;
        committed = 0;
      }

      if (!dragging) {
        const height = node.clientHeight;
        origin = glide.current
          ? target.current
          : Math.round(node.scrollTop / height);
        stop();
        node.style.scrollSnapType = "none";
        travelled = node.scrollTop - origin * height;
        dragging = true;
      }

      travelled += delta;
      window.clearTimeout(idle);

      if (Math.abs(travelled) >= COMMIT_DISTANCE) {
        committed = Math.sign(travelled);
        committedAt = event.timeStamp;
        dragging = false;
        goTo(origin + committed);
        return;
      }

      node.scrollTop = origin * node.clientHeight + travelled;
      idle = window.setTimeout(() => {
        dragging = false;
        goTo(origin);
      }, IDLE_MS);
    };

    // A finger takes over from any glide in progress.
    const handleTouch = () => {
      window.clearTimeout(idle);
      dragging = false;
      stop();
      node.style.scrollSnapType = "";
    };

    node.addEventListener("wheel", handleWheel, { passive: false });
    node.addEventListener("touchstart", handleTouch, { passive: true });
    return () => {
      window.clearTimeout(idle);
      stop();
      node.removeEventListener("wheel", handleWheel);
      node.removeEventListener("touchstart", handleTouch);
    };
  }, [goTo, stop]);

  return { scroller, flight, goTo, stepBy };
};
