"use client";

import { useMemo, useState } from "react";
import { Column, Row, ToggleButton } from "@once-ui-system/core";
import { ProjectCard } from "@/components/ProjectCard";

export interface ProjectItem {
  slug: string;
  title: string;
  summary: string;
  content: string;
  images: string[];
  link?: string;
  repo?: string;
  category?: string;
  status?: string;
  stack?: string[];
}

interface ProjectsGridProps {
  projects: ProjectItem[];
  showFilter?: boolean;
}

const ALL_CATEGORY = "All";

export function ProjectsGrid({ projects, showFilter = false }: ProjectsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_CATEGORY);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(projects.map((p) => p.category).filter((c): c is string => Boolean(c))),
    );
    return unique.length > 1 ? [ALL_CATEGORY, ...unique] : [];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === ALL_CATEGORY) return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <Column fillWidth gap="l">
      {showFilter && categories.length > 0 && (
        <Row gap="8" wrap horizontal="center" role="group" aria-label="Filter projects by category">
          {categories.map((category) => (
            <ToggleButton
              key={category}
              label={category}
              size="s"
              selected={selectedCategory === category}
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            />
          ))}
        </Row>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
          gap: "24px",
          width: "100%",
        }}
      >
        {filteredProjects.map((post, index) => (
          <ProjectCard
            priority={index < 2}
            key={post.slug}
            href={`/project/${post.slug}`}
            images={post.images}
            title={post.title}
            description={post.summary}
            content={post.content}
            link={post.link}
            repo={post.repo}
            category={post.category}
            status={post.status}
            stack={post.stack}
          />
        ))}
      </div>
    </Column>
  );
}
