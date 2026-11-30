import type { Metadata } from "next";
import { FaArrowDown } from "react-icons/fa6";
import PageShell from "@/components/v3/PageShell";
import PillButton from "@/components/v3/PillButton";
import Reveal from "@/components/Reveal";

const CV_URL = "/CV-Muhammad Akbar Ramadhan.pdf";

export const metadata: Metadata = {
  title: "CV",
  description: "Download or preview my CV.",
};

export default function V3CvPage() {
  return (
    <PageShell word="Resume">
      <section className="mx-auto grid max-w-6xl gap-10 px-6 pt-10 pb-24 md:px-10 lg:grid-cols-[1fr_1.6fr] lg:items-start lg:pt-16">
        <Reveal className="lg:sticky lg:top-36">
          <p className="font-adelia italic text-2xl md:text-3xl text-primary mb-4">
            Resume
          </p>
          <h1 className="text-4xl md:text-6xl font-bold leading-[1.05]">
            Muhammad Akbar Ramadhan
          </h1>
          <p className="mt-6 text-lg md:text-xl text-ink-muted border-l-2 border-primary pl-4">
            Full Stack Developer at PT Bank Mandiri (Persero) Tbk.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <PillButton href={CV_URL} download icon={<FaArrowDown size={13} />}>
              Download PDF
            </PillButton>
            {/* Many phone browsers cannot show a PDF inline, so offer this too. */}
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base text-ink-faint hover:text-primary transition-colors duration-200"
            >
              Open in new tab &#8599;
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="w-full aspect-[1/1.4142] overflow-hidden rounded-lg border border-line bg-surface-muted shadow-2xl shadow-black/20">
            <iframe
              src={`${CV_URL}#toolbar=0&navpanes=0&view=FitH`}
              title="CV preview"
              className="h-full w-full"
            />
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
