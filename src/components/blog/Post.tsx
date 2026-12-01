"use client";

import { Card, Column, Media, Row, Avatar, Tag, Text } from "@once-ui-system/core";
import { formatDate } from "@/utils/formatDate";
import { person } from "@/resources";

interface PostProps {
  post: any;
  thumbnail: boolean;
  direction?: "row" | "column";
}

export default function Post({ post, thumbnail, direction }: PostProps) {
  return (
    <Card
      fillWidth
      key={post.slug}
      href={`/blog/${post.slug}`}
      transition="micro-medium"
      direction={direction}
      border="neutral-alpha-weak"
      background="surface"
      padding="4"
      radius="l-4"
      gap={direction === "column" ? undefined : "24"}
      s={{ direction: "column" }}
    >
      {post.metadata.image && thumbnail && (
        <Media
          priority
          sizes="(max-width: 768px) 100vw, 640px"
          border="neutral-alpha-weak"
          cursor="interactive"
          radius="l"
          src={post.metadata.image}
          alt={"Thumbnail of " + post.metadata.title}
          aspectRatio="16 / 9"
        />
      )}
      <Row fillWidth>
        <Column fillWidth paddingY="24" paddingX="l" gap="16" vertical="center">
          <Row gap="16" vertical="center" wrap>
            <Row vertical="center" gap="12">
              <Avatar src={person.avatar} size="s" />
              <Text variant="label-default-s">{person.name}</Text>
            </Row>
            <Text variant="body-default-xs" onBackground="neutral-weak">
              {formatDate(post.metadata.publishedAt, false)}
            </Text>
            {post.readingTime && (
              <Text variant="body-default-xs" onBackground="neutral-weak">
                · {post.readingTime}
              </Text>
            )}
          </Row>
          <Text variant="heading-strong-l" wrap="balance">
            {post.metadata.title}
          </Text>
          {post.metadata.summary && (
            <Text
              variant="body-default-s"
              onBackground="neutral-weak"
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {post.metadata.summary}
            </Text>
          )}
          {post.metadata.tag && (
            <Row paddingTop="4">
              <Tag size="s" variant="neutral">
                {post.metadata.tag}
              </Tag>
            </Row>
          )}
        </Column>
      </Row>
    </Card>
  );
}
