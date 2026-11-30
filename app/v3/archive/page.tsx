import type { Metadata } from "next";
import Link from "next/link";
import {
  FaAndroid,
  FaApple,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaDownload,
  FaGithub,
} from "react-icons/fa6";
import { Archives } from "@/data/archive";
import PageShell from "@/components/v3/PageShell";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Archive",
  description: "A list of projects I've built.",
};

const PLATFORM_ICON = {
  Android: FaAndroid,
  iOS: FaApple,
  Windows: FaDownload,
  macOS: FaDownload,
};

// Newest year first, keeping the order of the data within each year.
const years = [...new Set(Archives.map((archive) => archive.year))].sort(
  (a, b) => b - a,
);

const iconLink =
  "flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-faint hover:border-primary hover:text-primary transition-colors duration-200";

export default function V3ArchivePage() {
  return (
    <PageShell word="Archive">
      <section className="mx-auto max-w-5xl px-6 pt-10 pb-24 md:px-10 lg:pt-16">
        <Reveal>
          <p className="font-adelia italic text-2xl md:text-3xl text-primary mb-4">
            Archive
          </p>
          <h1 className="text-4xl md:text-6xl font-bold">
            A list of things I&apos;ve built.
          </h1>
        </Reveal>

        {years.map((year) => (
          <div
            key={year}
            className="mt-16 grid gap-4 md:grid-cols-[10rem_1fr] md:gap-8"
          >
            {/* The year stays in view while its projects scroll past. */}
            <h2 className="h-fit text-5xl md:text-6xl font-bold text-primary md:sticky md:top-28">
              {year}
            </h2>
            <ul className="flex flex-col gap-4">
              {Archives.filter((archive) => archive.year === year).map(
                (archive) => (
                  <li key={archive.id}>
                    <Reveal>
                      <div className="flex flex-col gap-4 rounded-xl border border-line bg-surface/80 p-5 md:p-6 backdrop-blur-sm hover:border-primary/60 transition-colors duration-300 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-xl md:text-2xl font-bold">
                              {archive.title}
                            </h3>
                            {archive.status !== "Done" && (
                              <span className="rounded-full border border-primary/30 px-2 py-0.5 text-xs text-primary">
                                {archive.status}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-base text-ink-muted">
                            {archive.madeAt}
                          </p>
                          <p className="mt-1 text-sm text-ink-faint">
                            {archive.buildWith.join(" / ")}
                          </p>
                        </div>

                        <div className="flex shrink-0 gap-2">
                          {archive.link.webUrl && (
                            <a
                              href={archive.link.webUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Visit ${archive.title} website`}
                              className={iconLink}
                            >
                              <FaArrowUpRightFromSquare size={15} />
                            </a>
                          )}
                          {archive.link.gitHubUrl && (
                            <a
                              href={archive.link.gitHubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${archive.title} source on GitHub`}
                              className={iconLink}
                            >
                              <FaGithub size={16} />
                            </a>
                          )}
                          {archive.link.downloadUrl?.map((download) => {
                            const Icon = PLATFORM_ICON[download.platform];
                            return (
                              <a
                                key={download.platform}
                                href={download.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Download ${archive.title} for ${download.platform}`}
                                className={iconLink}
                              >
                                <Icon size={16} />
                              </a>
                            );
                          })}
                          {archive.detail && (
                            <Link
                              href={`/v3/archive/${archive.id}`}
                              aria-label={`View ${archive.title} details`}
                              className={iconLink}
                            >
                              <FaArrowRight size={15} />
                            </Link>
                          )}
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ),
              )}
            </ul>
          </div>
        ))}
      </section>
    </PageShell>
  );
}
