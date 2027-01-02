"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { projects, type ProjectType } from "@/lib/projects";

const filters: Array<"All work" | ProjectType> = ["All work", "Websites", "Branding", "Print"];

export default function PortfolioBrowser() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All work");
  const visibleProjects = useMemo(
    () => filter === "All work" ? projects : projects.filter((project) => project.category === filter),
    [filter],
  );

  return (
    <>
      <div className="filter-bar" role="group" aria-label="Filter projects">
        {filters.map((item) => (
          <button
            aria-pressed={filter === item}
            className={`filter-button${filter === item ? " is-active" : ""}`}
            key={item}
            onClick={() => setFilter(item)}
            type="button"
          >
            {item}<span>{item === "All work" ? "08" : String(projects.filter((project) => project.category === item).length).padStart(2, "0")}</span>
          </button>
        ))}
      </div>
      <div className="project-grid">
        {visibleProjects.map((project, index) => (
          <Link
            className="project-card"
            href={`/portfolio/${project.slug}`}
            key={project.slug}
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <div className="project-image-wrap">
              <Image
                className="project-image"
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 680px) 100vw, (max-width: 900px) 50vw, 600px"
              />
              <span className="project-index">0{projects.indexOf(project) + 1}</span>
              <span className="project-open" aria-hidden="true">↗</span>
            </div>
            <div className="project-card-info">
              <div><h2>{project.name}</h2><p>{project.type}</p></div>
              <span className="project-year">{project.year}</span>
            </div>
          </Link>
        ))}
      </div>
      <p className="results-count">Showing {visibleProjects.length.toString().padStart(2, "0")} projects</p>
    </>
  );
}
