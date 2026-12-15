import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProjectBySlug, getAllProjects } from "@/features/projects/utils";
import { ProjectDetailView } from "@/features/projects/components/ProjectDetailView";
import { buildPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Saswat Ranjan Mohanty",
    };
  }

  return buildPageMetadata({
    title: `${project.project_name} | Saswat Ranjan Mohanty`,
    description: project.description,
    path: `/projects/${project.slug}`,
    image: project.image,
  });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = getAllProjects();
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.project_name,
    description: project.description,
    url: new URL(`/projects/${project.slug}`, siteConfig.url).toString(),
    author: {
      "@type": "Person",
      name: siteConfig.name,
    },
    ...(project.image
      ? { image: new URL(project.image, siteConfig.url).toString() }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ProjectDetailView project={project} allProjects={allProjects} />
    </>
  );
}
