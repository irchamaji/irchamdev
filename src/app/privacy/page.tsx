import { Column, Heading, Meta, Schema, Text } from "@once-ui-system/core";
import { baseURL, person } from "@/resources";

const privacy = {
  path: "/privacy",
  title: "Privacy policy",
  description: "Privacy policy for ircham.dev and the personal apps of Ircham Aji",
  updated: "28 December 2026",
  intro:
    "This policy covers ircham.dev and the personal apps and tools that Ircham Aji operates. If an app has its own privacy policy, that policy applies.",
  sections: [
    {
      title: "Website",
      text: "ircham.dev has no user accounts and no ads. Your theme choice stays in your browser. The hosting provider, Cloudflare, can process technical data, such as your IP address, to deliver and protect the site.",
    },
    {
      title: "Personal apps",
      text: "some apps are private, and only the owner uses them. If an app connects to another service, such as Google Drive, it uses that access only for the function that the user approved.",
    },
    {
      title: "Data sharing",
      text: "personal data is not sold, and it is not used for ads.",
    },
    {
      title: "Contact",
      text: person.email,
    },
  ],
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
        {privacy.intro}
      </Text>
      {privacy.sections.map((section) => (
        <Text as="p" variant="body-default-l" key={section.title}>
          <strong>{section.title}:</strong> {section.text}
        </Text>
      ))}
    </Column>
  );
}
