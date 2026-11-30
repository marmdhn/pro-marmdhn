import Image from "next/image";
import Link from "next/link";
import { motion, MotionValue } from "framer-motion";
import { Experiences } from "@/data/experiences";
import { MobileWorks, Works } from "@/data/works";
import { skills } from "@/data/skills";
import Layer from "@/components/v3/Layer";
import { entrance } from "@/components/v3/entrance";

export interface SlideProps {
  position: MotionValue<number>;
  step: number;
  still: boolean;
}

type Slide = {
  (props: SlideProps): React.ReactNode;
  /** Lets the slide use more of a large screen than the text column does. */
  wide?: boolean;
};

const depthOf = (still: boolean, depth: number) => (still ? 0 : depth);

// The entrance animations sit inside the layers, so they play once on load and
// leave the scroll-driven motion alone.
const HeroSlide: Slide = ({ position, step, still }) => (
  <div>
    <Layer position={position} step={step} depth={depthOf(still, 180)}>
      <motion.p
        {...entrance(0.25)}
        className="font-adelia italic text-xl md:text-3xl text-primary mb-4"
      >
        Full Stack Developer
      </motion.p>
    </Layer>
    <Layer position={position} step={step} depth={depthOf(still, 220)}>
      <h1 className="text-5xl md:text-7xl xl:text-8xl font-bold leading-[1.05]">
        {["Muhammad", "Akbar"].map((word, index) => (
          <motion.span
            key={word}
            {...entrance(0.4 + index * 0.12, { y: 60 })}
            className="mr-[0.25em] inline-block"
          >
            {word}
          </motion.span>
        ))}
        <br />
        <motion.span {...entrance(0.64, { y: 60 })} className="inline-block">
          Ramadhan
        </motion.span>
      </h1>
    </Layer>
    <Layer position={position} step={step} depth={depthOf(still, 270)}>
      <motion.p
        {...entrance(0.9)}
        className="mt-8 max-w-xl text-lg text-ink-muted border-l-2 border-primary pl-4"
      >
        I build reliable backend services and APIs for large-scale
        applications, and full-stack products when a project needs one.
      </motion.p>
    </Layer>
  </div>
);

const AboutSlide: Slide = ({ position, step, still }) => (
  <div className="max-w-3xl">
    <Layer
      position={position}
      step={step}
      depth={depthOf(still, 200)}
      drift={depthOf(still, -160)}
    >
      <p className="text-base md:text-3xl leading-relaxed md:leading-relaxed">
        I&apos;m a{" "}
        <span className="font-adelia italic text-primary">
          Full Stack Developer
        </span>{" "}
        currently working across backend and frontend at Bank Mandiri, building
        internal web applications and data-driven dashboards with AI
        integration, using Java and Spring Boot. Before that, I worked on
        enterprise web applications and legacy system modernization at Taiwan
        Mobile, and on mobile and front-end products at Telkom Foundation,
        shipping in Flutter, Vue, and React.
      </p>
    </Layer>
    <Layer position={position} step={step} depth={depthOf(still, 420)}>
      <ul className="mt-5 md:mt-8 flex flex-wrap gap-1.5 md:gap-2 text-[11px] md:text-sm text-ink-faint">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-line px-2 md:px-3 md:py-1"
          >
            {skill}
          </li>
        ))}
      </ul>
    </Layer>
  </div>
);

const ContactSlide: Slide = ({ position, step, still }) => (
  <div>
    <Layer
      position={position}
      step={step}
      depth={depthOf(still, 240)}
      zoom={depthOf(still, 0.25)}
    >
      <h2 className="max-w-2xl text-3xl md:text-6xl font-bold leading-tight">
        Currently open to new opportunities.
        <span className="mt-4 block font-adelia italic font-normal text-primary">
          Let&apos;s talk.
        </span>
      </h2>
    </Layer>
    <Layer position={position} step={step} depth={depthOf(still, 420)}>
      <a
        href="mailto:makbarramadhan62@gmail.com"
        className="mt-10 inline-block break-all text-lg underline decoration-primary underline-offset-8 hover:text-primary transition-colors duration-200"
      >
        makbarramadhan62@gmail.com
      </a>
    </Layer>
  </div>
);

const experienceSlides: Slide[] = Experiences.map(
  (experience) =>
    function ExperienceSlide({ position, step, still }: SlideProps) {
      return (
        <div>
          <Layer
            position={position}
            step={step}
            depth={depthOf(still, 380)}
            drift={depthOf(still, 240)}
          >
            <p className="text-6xl md:text-8xl xl:text-9xl font-bold text-primary leading-none">
              {experience.year}
            </p>
          </Layer>
          <Layer position={position} step={step} depth={depthOf(still, 220)}>
            <h2 className="mt-6 text-3xl md:text-5xl xl:text-6xl font-bold">
              {experience.title}
            </h2>
            <p className="mt-2 text-lg md:text-2xl xl:text-3xl text-ink-faint">
              @ {experience.corporate}
            </p>
          </Layer>
          <Layer position={position} step={step} depth={depthOf(still, 100)}>
            <p className="mt-5 md:mt-7 max-w-4xl text-base md:text-xl xl:text-2xl xl:leading-relaxed text-ink-muted">
              {experience.description}
            </p>
          </Layer>
        </div>
      );
    },
);

interface Project {
  title: string;
  description: string;
  techStack: string[];
  image: string;
  portrait: boolean;
  links: { label: string; url: string }[];
}

const projects: Project[] = [
  ...MobileWorks.map((app) => ({
    title: app.title,
    description: app.description,
    techStack: app.techStack,
    image: app.imgUrl ?? "",
    portrait: true,
    links: [
      { label: "Google Play", url: app.playStoreUrl },
      { label: "App Store", url: app.appStoreUrl },
    ],
  })),
  ...Works.map((work) => ({
    title: work.title,
    description: work.description,
    techStack: work.techStack,
    image: work.imgUrl,
    portrait: false,
    links: work.websiteUrl
      ? [{ label: "Visit website", url: work.websiteUrl }]
      : [],
  })),
];

const workSlides: Slide[] = projects.map((project, projectIndex) => {
  const WorkSlide: Slide = ({ position, step, still }) => {
      return (
        <div
          className={`flex gap-6 md:gap-12 ${
            project.portrait
              ? "flex-col md:flex-row md:items-center"
              : "flex-col lg:flex-row lg:items-center"
          }`}
        >
          <Layer
            position={position}
            step={step}
            depth={depthOf(still, 420)}
            drift={depthOf(still, -200)}
            zoom={depthOf(still, 0.3)}
            className={
              project.portrait ? "shrink-0" : "w-full shrink-0 lg:w-[58%] xl:w-[66%] lg:max-w-[calc((100dvh-12rem)*16/9)]"
            }
          >
            <div
              className={`relative overflow-hidden bg-surface-muted ${
                project.portrait
                  ? "h-[33dvh] md:h-[64dvh] aspect-[720/1563] rounded-2xl"
                  : "w-full aspect-video rounded-lg"
              }`}
            >
              {project.image && (
                <Image
                  src={`/work/${project.image}`}
                  alt={project.title}
                  fill
                  unoptimized
                  loading="eager"
                  className="object-cover"
                />
              )}
            </div>
          </Layer>
          <Layer position={position} step={step} depth={depthOf(still, 160)}>
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold">
              {project.title}
            </h2>
            <p className="mt-2 text-base xl:text-lg text-ink-faint">
              {project.techStack.join(" / ")}
            </p>
            <p className="mt-3 md:mt-5 max-w-lg text-base md:text-lg xl:text-xl text-ink-muted">
              {project.description}
            </p>
            <div className="mt-4 md:mt-6 flex gap-6 text-base xl:text-lg">
              {project.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline underline-offset-4"
                >
                  {link.label} &#8599;
                </Link>
              ))}
            </div>
            {projectIndex === projects.length - 1 && (
              <Link
                href="/v3/archive"
                className="mt-6 md:mt-8 inline-block text-base xl:text-lg text-ink-faint hover:text-primary transition-colors duration-200"
              >
                View more projects &#8594;
              </Link>
            )}
          </Layer>
        </div>
      );
  };
  WorkSlide.wide = !project.portrait;
  return WorkSlide;
});

export const SECTIONS: { id: string; label: string; slides: Slide[] }[] = [
  { id: "intro", label: "Intro", slides: [HeroSlide] },
  { id: "about", label: "About", slides: [AboutSlide] },
  { id: "experience", label: "Experience", slides: experienceSlides },
  { id: "work", label: "Work", slides: workSlides },
  { id: "contact", label: "Contact", slides: [ContactSlide] },
];
