import { notFound } from "next/navigation";
import { getPosts } from "@/utils/utils";
import {
  Meta,
  Schema,
  Carousel,
  Column,
  Flex,
  Heading,
  Media,
  Row,
  Tag,
  Text,
  SmartLink,
  Line,
} from "@once-ui-system/core";
import { baseURL, about, person, project } from "@/resources";
import { formatDate } from "@/utils/formatDate";
import { ScrollToHash, CustomMDX } from "@/components";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { Metadata } from "next";
import { Projects } from "@/components/project/Projects";

// Only the slugs built at build time exist; anything else is a 404.
// (The Worker cannot read the MDX folder at runtime.)
export const dynamicParams = false;

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getPosts(["src", "app", "project", "projects"]);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}): Promise<Metadata> {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const posts = getPosts(["src", "app", "project", "projects"]);
  const post = posts.find((p) => p.slug === slugPath);

  if (!post) return {};

  return Meta.generate({
    title: post.metadata.title,
    description: post.metadata.summary,
    baseURL: baseURL,
    image:
      post.metadata.image ||
      post.metadata.images[0] ||
      `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`,
    path: `${project.path}/${post.slug}`,
  });
}

export default async function ProjectSlug({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}) {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const allProjects = getPosts(["src", "app", "project", "projects"]);
  const post = allProjects.find((p) => p.slug === slugPath);

  if (!post) {
    notFound();
  }

  const hasRelated = allProjects.some((p) => p.slug !== post.slug);

  return (
    <Column as="section" maxWidth="m" horizontal="center" gap="l">
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        path={`${project.path}/${post.slug}`}
        title={post.metadata.title}
        description={post.metadata.summary}
        datePublished={post.metadata.publishedAt}
        dateModified={post.metadata.publishedAt}
        image={
          post.metadata.image ||
          post.metadata.images[0] ||
          `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`
        }
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column maxWidth="s" gap="12" horizontal="center" align="center">
        <SmartLink href={project.path}>
          <Text variant="label-strong-s" onBackground="neutral-weak">
            ← Back to projects
          </Text>
        </SmartLink>
        <Heading variant="display-strong-m" wrap="balance">
          {post.metadata.title}
        </Heading>
        <Row gap="12" wrap horizontal="center" vertical="center">
          {post.metadata.category && (
            <Tag size="s" variant="neutral">
              {post.metadata.category}
            </Tag>
          )}
          {post.metadata.status && (
            <Tag size="s" variant="brand">
              {post.metadata.status}
            </Tag>
          )}
          {post.metadata.publishedAt && (
            <Text variant="body-default-xs" onBackground="neutral-weak">
              {formatDate(post.metadata.publishedAt)}
            </Text>
          )}
          {post.readingTime && (
            <Text variant="body-default-xs" onBackground="neutral-weak">
              · {post.readingTime}
            </Text>
          )}
        </Row>
        {post.metadata.stack && post.metadata.stack.length > 0 && (
          <Row gap="8" wrap horizontal="center" paddingTop="4">
            {post.metadata.stack.map((tech) => (
              <Tag key={tech} size="s" variant="neutral">
                {tech}
              </Tag>
            ))}
          </Row>
        )}
      </Column>

      {post.metadata.disclaimer && (
        <Column fillWidth maxWidth="s">
          <DisclaimerBanner title="Note">{post.metadata.disclaimer}</DisclaimerBanner>
        </Column>
      )}

      {post.metadata.images.length > 0 &&
        (post.metadata.images.length === 1 ? (
          <Media
            priority
            aspectRatio="16 / 9"
            radius="m"
            alt={post.metadata.imageAlts?.[0] || post.metadata.title}
            src={post.metadata.images[0]}
          />
        ) : (
          <Carousel
            aspectRatio="16 / 9"
            sizes="(max-width: 960px) 100vw, 960px"
            items={post.metadata.images.map((image, idx) => ({
              slide: image,
              alt:
                post.metadata.imageAlts?.[idx] || `${post.metadata.title} screenshot ${idx + 1}`,
            }))}
          />
        ))}

      {(post.metadata.link || post.metadata.repo) && (
        <Row gap="24" wrap horizontal="center" paddingY="8">
          {post.metadata.link && (
            <SmartLink href={post.metadata.link} suffixIcon="arrowUpRight">
              <Flex gap="8" vertical="center">
                <Text variant="label-strong-m">Visit project</Text>
                <Text variant="body-default-xs" onBackground="neutral-weak">
                  {post.metadata.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                </Text>
              </Flex>
            </SmartLink>
          )}
          {post.metadata.repo && (
            <SmartLink href={post.metadata.repo} prefixIcon="github" suffixIcon="arrowUpRight">
              <Text variant="label-strong-m">Source code</Text>
            </SmartLink>
          )}
        </Row>
      )}

      <Column style={{ margin: "auto" }} as="article" maxWidth="xs">
        <CustomMDX source={post.content} />
      </Column>

      {hasRelated && (
        <Column fillWidth gap="32" horizontal="center" marginTop="40">
          <Line maxWidth="40" />
          <Heading as="h2" variant="heading-strong-xl">
            Related projects
          </Heading>
          <Projects exclude={[post.slug]} range={[1, 2]} paddingX="0" />
        </Column>
      )}
      <ScrollToHash />
    </Column>
  );
}
