"use client";

import { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import {
  motion,
  MotionConfig,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import MarLogo from "@/components/MarLogo";
import ThemeToggle from "@/components/ThemeToggle";
import Backdrop from "@/components/v3/Backdrop";
import PillButton from "@/components/v3/PillButton";
import { entrance } from "@/components/v3/entrance";
import SideMenu from "@/components/v3/SideMenu";
import SlideStage from "@/components/v3/SlideStage";
import { SECTIONS } from "@/components/v3/slides";
import { useStepScroll } from "@/components/v3/useStepScroll";
import { useHasMounted } from "@/lib/useHasMounted";

// Flatten sections into a list of steps, one screen of scrolling each.
const sections = SECTIONS.map((section, index) => ({
  ...section,
  count: section.slides.length,
  start: SECTIONS.slice(0, index).reduce(
    (total, previous) => total + previous.slides.length,
    0,
  ),
}));
const steps = sections.flatMap((section) => section.slides);

const Deck = () => {
  const [active, setActive] = useState(0);
  const hasMounted = useHasMounted();
  const reducedMotion = useReducedMotion();
  const still = hasMounted && Boolean(reducedMotion);

  const { scroller, flight, goTo, stepBy } = useStepScroll(
    steps.length,
    still,
  );

  const position = useMotionValue(0);
  const { scrollY } = useScroll({ container: scroller });

  useMotionValueEvent(scrollY, "change", (value) => {
    const height = scroller.current?.clientHeight;
    if (!height) return;
    position.set(value / height);
    setActive(Math.round(value / height));
  });

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      // Leave Space alone when a control is focused, so it can still click it.
      const onControl = (event.target as HTMLElement).closest("a, button");
      if (event.key === " " && onControl) return;

      const moves: Record<string, () => void> = {
        ArrowDown: () => stepBy(1),
        PageDown: () => stepBy(1),
        " ": () => stepBy(event.shiftKey ? -1 : 1),
        ArrowUp: () => stepBy(-1),
        PageUp: () => stepBy(-1),
        Home: () => goTo(0),
        End: () => goTo(steps.length - 1),
      };

      if (event.key in moves) {
        event.preventDefault();
        moves[event.key]();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goTo, stepBy]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-dvh overflow-hidden bg-surface text-ink font-calibre">
        <motion.header
          {...entrance(0.1, { y: -24 })}
          className="absolute inset-x-0 top-0 z-30 flex h-20 items-center justify-between px-6 md:px-10"
        >
          <button
            type="button"
            onClick={() => goTo(0)}
            aria-label="Back to intro"
            className="hover:text-primary hover:cursor-pointer transition-colors duration-200"
          >
            <MarLogo className="h-7 w-auto" />
          </button>
          <div className="flex items-center gap-4 md:gap-6">
            <ThemeToggle />
            <PillButton href="/v3/cv" icon={<FaArrowRight size={13} />}>
              View Resume
            </PillButton>
          </div>
        </motion.header>

        <SideMenu sections={sections} active={active} onSelect={goTo} />

        <div
          ref={scroller}
          className="h-dvh overflow-y-auto overscroll-contain snap-y snap-mandatory"
        >
          {/* The stage stays on screen while the empty steps below scroll past. */}
          <main className="sticky top-0 z-10 h-dvh overflow-hidden">
            {sections.map((section) => (
              <Backdrop
                key={section.id}
                position={position}
                flight={flight}
                word={section.label}
                start={section.start}
                count={section.count}
                still={still}
              />
            ))}

            {steps.map((slide, step) => (
              <div
                key={step}
                inert={step !== active}
                className={`absolute inset-0 flex items-center pt-16 pl-6 pr-14 md:pl-10 md:pr-24 lg:pr-44 ${
                  step === active ? "" : "pointer-events-none"
                }`}
              >
                <div
                  className={`mx-auto w-full ${
                    slide.wide ? "max-w-[100rem]" : "max-w-5xl"
                  }`}
                >
                  <SlideStage
                    slide={slide}
                    position={position}
                    flight={flight}
                    step={step}
                    still={still}
                  />
                </div>
              </div>
            ))}
          </main>

          <div aria-hidden="true" className="-mt-[100dvh]">
            {steps.map((_, step) => (
              <div key={step} className="h-dvh snap-start snap-always" />
            ))}
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};

export default Deck;
