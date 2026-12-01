import { getPosts } from "@/utils/utils";
import { Column } from "@once-ui-system/core";
import { ProjectsGrid, ProjectItem } from "./ProjectsGrid";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
  featuredOnly?: boolean;
  showFilter?: boolean;
  paddingX?: "0" | "l";
}

export function Projects({
  range,
  exclude,
  featuredOnly = false,
  showFilter = false,
  paddingX = "l",
}: ProjectsProps) {
  let allProjects = getPosts(["src", "app", "project", "projects"]);

  if (exclude && exclude.length > 0) {
    allProjects = allProjects.filter((post) => !exclude.includes(post.slug));
  }

  if (featuredOnly) {
    const featured = allProjects.filter((post) => post.metadata.featured);
    if (featured.length > 0) {
      allProjects = featured;
    }
  }

  const sortedProjects = allProjects.sort((a, b) => {
    const dateDiff =
      new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
    if (dateDiff !== 0) return dateDiff;
    return Number(Boolean(b.metadata.featured)) - Number(Boolean(a.metadata.featured));
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  const items: ProjectItem[] = displayedProjects.map((post) => ({
    slug: post.slug,
    title: post.metadata.title,
    summary: post.metadata.summary,
    content: post.content,
    images: post.metadata.images,
    link: post.metadata.link,
    repo: post.metadata.repo,
    category: post.metadata.category,
    status: post.metadata.status,
    stack: post.metadata.stack,
  }));

  if (items.length === 0) {
    return null;
  }

  return (
    <Column fillWidth marginBottom="40" paddingX={paddingX === "0" ? undefined : paddingX}>
      <ProjectsGrid projects={items} showFilter={showFilter} />
    </Column>
  );
}
