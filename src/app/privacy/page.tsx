import { Column, Heading, Meta, Schema, Text } from "@once-ui-system/core";
import { baseURL, person } from "@/resources";

const privacy = {
  path: "/privacy",
  title: "Privacy policy: Baboon Backup",
  description: "Privacy policy for Baboon Backup, a private app",
  updated: "28 December 2026",
  body: "Baboon Backup is a private app. Only its owner uses it. It stores encrypted backup files in the owner's Google Drive, and it can access only the files that it creates. It does not collect or share data from other people.",
};

const image = `/api/og/generate?title=${encodeURIComponent(privacy.title)}`;

export async function generateMetadata() {
  return Meta.generate({
    title: privacy.title,
    description: privacy.description,
    baseURL: baseURL,
    image: image,
    path: privacy.path,
  });
}

export default function Privacy() {
  return (
    <Column maxWidth="s" fillWidth gap="m" paddingY="l">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={privacy.title}
        description={privacy.description}
        path={privacy.path}
        image={image}
        author={{
          name: person.name,
          url: `${baseURL}/about`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading as="h1" variant="display-strong-s" wrap="balance">
        {privacy.title}
      </Heading>
      <Text variant="body-default-s" onBackground="neutral-weak">
        Last updated: {privacy.updated}
      </Text>
      <Text as="p" variant="body-default-l">
        {privacy.body}
      </Text>
    </Column>
  );
}
