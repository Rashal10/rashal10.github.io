import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "../../../components/CaseStudy";
import { profile } from "../../../data/profile";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return profile.projects.map(({ slug }) => ({ slug }));
}
async function getProject(params: Props["params"]) {
  const { slug } = await params;
  return profile.projects.find(project => project.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params);
  const title = project.title + " — " + profile.name;
  return {
    title,
    description: project.description,
    openGraph: {
      type: "article",
      locale: "en_US",
      title,
      description: project.description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, type: "image/png", alt: profile.name }],
    },
  };
}
export default async function ProjectPage({ params }: Props) {
  return <CaseStudy project={await getProject(params)} />;
}
