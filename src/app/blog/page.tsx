import { Column, Heading, Meta, Row, Schema, SmartLink, Text } from "@once-ui-system/core";
import { Mailchimp } from "@/components";
import { Posts } from "@/components/blog/Posts";
import { baseURL, blog, person } from "@/resources";
import { getPosts } from "@/utils/utils";

export async function generateMetadata() {
  return Meta.generate({
    title: blog.title,
    description: blog.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(blog.title)}`,
    path: blog.path,
  });
}

export default function Blog() {
  const allPosts = getPosts(["src", "app", "blog", "posts"]);
  const totalPosts = allPosts.length;

  return (
    <Column maxWidth="m" paddingTop="24" fillWidth>
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={blog.title}
        description={blog.description}
        path={blog.path}
        image={`/api/og/generate?title=${encodeURIComponent(blog.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}/about`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Row
        fillWidth
        horizontal="between"
        vertical="center"
        wrap
        gap="16"
        marginBottom="l"
        paddingX="24"
      >
        <Heading variant="heading-strong-xl">{blog.title}</Heading>
        <SmartLink href="/api/rss" prefixIcon="rss">
          <Text variant="label-default-s" onBackground="neutral-weak">
            RSS
          </Text>
        </SmartLink>
      </Row>
      <Column fillWidth flex={1} gap="40">
        {totalPosts >= 1 && <Posts range={[1, 1]} thumbnail />}
        {totalPosts >= 2 && <Posts range={[2, 3]} columns="2" thumbnail direction="column" />}
        <Mailchimp marginBottom="l" />
        {totalPosts >= 4 && (
          <>
            <Heading as="h2" variant="heading-strong-xl" marginLeft="l">
              Earlier posts
            </Heading>
            <Posts range={[4]} columns="2" />
          </>
        )}
      </Column>
    </Column>
  );
}
