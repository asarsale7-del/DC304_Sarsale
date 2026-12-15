"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(normalizedQuery),
  );

  return (
    <>
      <label htmlFor="project-search" className="mt-4 block font-medium">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by project name"
        className="mt-2 w-full max-w-sm rounded border border-zinc-500 bg-transparent px-3 py-2"
      />
      {filteredProjects.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {filteredProjects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="underline"
              >
                {project.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4">No projects found.</p>
      )}
    </>
  );
}
