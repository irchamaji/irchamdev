import {
  Heading,
  Text,
  Button,
  Avatar,
  RevealFx,
  Column,
  Badge,
  Row,
  Schema,
  Meta,
  Line,
  SmartLink,
} from "@once-ui-system/core";
import { home, about, person, project, blog, baseURL, routes } from "@/resources";
import { StickFight } from "@/components";
import { Projects } from "@/components/project/Projects";
import { Posts } from "@/components/blog/Posts";
import { getPosts } from "@/utils/utils";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

export default function Home() {
  const blogPosts = routes["/blog"] ? getPosts(["src", "app", "blog", "posts"]) : [];

  return (
    <Column maxWidth="m" gap="xl" paddingY="12" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column fillWidth horizontal="center" gap="m">
        <Column maxWidth="s" horizontal="center" align="center">
          {home.featured.display && (
            <RevealFx
              fillWidth
              horizontal="center"
              paddingTop="16"
              paddingBottom="32"
              paddingLeft="12"
            >
              <Badge
                background="brand-alpha-weak"
                paddingX="12"
                paddingY="4"
                onBackground="neutral-strong"
                textVariant="label-default-s"
                arrow={false}
                href={home.featured.href}
              >
                <Row paddingY="2">{home.featured.title}</Row>
              </Badge>
            </RevealFx>
          )}
          <RevealFx translateY="4" fillWidth horizontal="center" paddingBottom="16">
            <Heading wrap="balance" variant="display-strong-l">
              {home.headline}
            </Heading>
          </RevealFx>
          <RevealFx
            translateY="8"
            delay={0.2}
            fillWidth
            horizontal="center"
            paddingBottom={home.tagline ? "16" : "32"}
          >
            <Text wrap="balance" onBackground="neutral-weak" variant="heading-default-xl">
              {home.subline}
            </Text>
          </RevealFx>
          {home.tagline && (
            <RevealFx translateY="8" delay={0.3} fillWidth horizontal="center" paddingBottom="32">
              <Text wrap="balance" onBackground="brand-medium" variant="heading-default-l">
                {home.tagline}
              </Text>
            </RevealFx>
          )}
          <RevealFx paddingTop="12" delay={0.4} horizontal="center">
            <Row gap="12" wrap horizontal="center" vertical="center">
              {routes["/project"] && (
                <Button
                  id="projects"
                  data-border="rounded"
                  href={project.path}
                  variant="primary"
                  size="m"
                  weight="default"
                  prefixIcon="grid"
                  arrowIcon
                >
                  View projects
                </Button>
              )}
              <Button
                id="about"
                data-border="rounded"
                href={about.path}
                variant="secondary"
                size="m"
                weight="default"
                arrowIcon
              >
                <Row gap="8" vertical="center" paddingRight="4">
                  {about.avatar.display && (
                    <Avatar
                      marginRight="8"
                      style={{ marginLeft: "-0.75rem" }}
                      src={person.avatar}
                      size="m"
                    />
                  )}
                  {about.title}
                </Row>
              </Button>
            </Row>
          </RevealFx>
        </Column>
      </Column>

      <RevealFx translateY="16" delay={0.5} fillWidth horizontal="center" paddingTop="24">
        <StickFight />
      </RevealFx>

      {routes["/project"] && (
        <Column fillWidth gap="l" paddingTop="24">
          <Line background="neutral-alpha-weak" />
          <Row fillWidth horizontal="between" vertical="center" wrap gap="12" paddingTop="8">
            <Column gap="4">
              <Heading as="h2" variant="display-strong-xs">
                Selected projects
              </Heading>
              <Text variant="body-default-s" onBackground="neutral-weak">
                Engineering write-ups on tools I built for real workflows.
              </Text>
            </Column>
            <SmartLink href={project.path} suffixIcon="arrowRight">
              <Text variant="label-default-s">All projects</Text>
            </SmartLink>
          </Row>
          <Projects featuredOnly range={[1, 3]} paddingX="0" />
        </Column>
      )}

      {routes["/blog"] && blogPosts.length > 0 && (
        <Column fillWidth gap="l" marginBottom="l">
          <Line background="neutral-alpha-weak" />
          <Row fillWidth horizontal="between" vertical="center" wrap gap="12" paddingTop="8">
            <Column gap="4">
              <Heading as="h2" variant="display-strong-xs">
                Latest writing
              </Heading>
              <Text variant="body-default-s" onBackground="neutral-weak">
                Deep dives on security audits, architecture, and systems.
              </Text>
            </Column>
            <SmartLink href={blog.path} suffixIcon="arrowRight">
              <Text variant="label-default-s">All posts</Text>
            </SmartLink>
          </Row>
          <Posts range={[1, 2]} columns={blogPosts.length > 1 ? "2" : "1"} thumbnail />
        </Column>
      )}
    </Column>
  );
}
