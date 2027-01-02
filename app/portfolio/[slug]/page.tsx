import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <section className="project-detail page-width">
        <Link className="back-link" href="/portfolio">← Back to all work</Link>
        <div className="project-detail-heading">
          <div><p className="eyebrow green">{project.category} / {project.year}</p><h1>{project.name}<span className="green">.</span></h1></div>
          <p>{project.description}</p>
        </div>
        <div className="project-detail-image">
          <Image
            className="project-detail-photo"
            src={project.detailImage}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 680px) 100vw, 1240px"
            priority
          />
          <span>{project.label}</span>
        </div>
        <div className="project-detail-meta">
          <div><span className="eyebrow">The work</span><h2>{project.type}</h2></div>
          <p>{project.description}</p>
          <a className="button button--lime" href={project.url} target="_blank" rel="noreferrer">
            {project.category === "Websites" ? "Visit the website" : "View on Behance"} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="project-next">
          <span className="eyebrow">Have a project in mind?</span>
          <Link href="/contact">Let&apos;s make yours next <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
