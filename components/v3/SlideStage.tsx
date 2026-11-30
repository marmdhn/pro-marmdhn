"use client";

import { MotionValue, useTransform } from "framer-motion";
import { SlideProps } from "@/components/v3/slides";
import { Flight } from "@/components/v3/useStepScroll";

interface SlideStageProps extends SlideProps {
  flight: MotionValue<Flight | null>;
  slide: (props: SlideProps) => React.ReactNode;
}

// Gives a slide its own idea of the scroll position. Normally that is the real
// one. During a jump, the two ends act as neighbors and the rest stay hidden.
const SlideStage = ({
  position,
  flight,
  slide: Slide,
  step,
  still,
}: SlideStageProps) => {
  const local = useTransform(() => {
    const scrolled = position.get();
    const jump = flight.get();
    if (!jump) return scrolled;

    const direction = Math.sign(jump.to - jump.from);
    if (step === jump.from) return step + direction * jump.progress;
    if (step === jump.to) return step - direction * (1 - jump.progress);
    return step + 2;
  });

  return <Slide position={local} step={step} still={still} />;
};

export default SlideStage;
