import path from "path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Archives } from "@/data/archive";
import { getPngDimensions } from "@/lib/getPngDimensions";
import ArchiveDetailView from "@/components/ArchiveDetailView";
import PageShell from "@/components/v3/PageShell";

const ARCHIVE_DIR = path.join(process.cwd(), "public", "archive");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ archiveId: string }>;
}): Promise<Metadata> {
  const { archiveId } = await params;
  const project = Archives.find((archive) => archive.id === archiveId);
  return {
    title: project?.title ?? "Archive",
    description: project
      ? `${project.title} — built at ${project.madeAt}.`
      : "Project not found.",
  };
}

export default async function V3ArchiveDetailPage({
  params,
}: {
  params: Promise<{ archiveId: string }>;
}) {
  const { archiveId } = await params;
  const detailData = Archives.find((archive) => archive.id === archiveId);
  if (!detailData) notFound();

  const coverSize = detailData.imageCover
    ? getPngDimensions(path.join(ARCHIVE_DIR, detailData.imageCover.fileUrl))
    : null;

  const photoSizes = Object.fromEntries(
    (detailData.detailPhoto ?? []).map((photo) => [
      photo,
      getPngDimensions(path.join(ARCHIVE_DIR, photo)),
    ]),
  );

  return (
    <PageShell word="Project">
      <ArchiveDetailView
        detailData={detailData}
        coverSize={coverSize}
        photoSizes={photoSizes}
        backHref="/v3/archive"
      />
    </PageShell>
  );
}
