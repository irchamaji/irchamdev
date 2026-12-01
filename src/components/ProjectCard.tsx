"use client";

import Link from "next/link";
import {
  Flex,
  Heading,
  Media,
  SmartLink,
  Tag,
  Text,
} from "@once-ui-system/core";
import styles from "./ProjectCard.module.scss";

export interface ProjectCardProps {
  href: string;
  priority?: boolean;
  images: string[];
  title: string;
  content: string;
  description: string;
  link?: string;
  repo?: string;
  category?: string;
  status?: string;
  stack?: string[];
}

const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80",
  "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=80",
  "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
];

function getFallbackImage(title: string): string {
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = (hash * 31 + title.charCodeAt(i)) & 0xffffffff;
  }
  return FALLBACK_IMAGES[Math.abs(hash) % FALLBACK_IMAGES.length];
}

function getStatusClassName(status?: string): string {
  const normalized = (status || "").toLowerCase();
  if (normalized === "live" || normalized === "self-hosted") {
    return `${styles.statusPill} ${styles.statusLive}`;
  }
  if (normalized === "on-demand") {
    return `${styles.statusPill} ${styles.statusOndemand}`;
  }
  return styles.statusPill;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  priority = false,
  images = [],
  title,
  content,
  description,
  link = "",
  repo = "",
  category,
  status,
  stack = [],
}) => {
  const displayLink = link ? link.replace(/^https?:\/\//, "").replace(/\/$/, "") : "";
  const coverImage = images.length > 0 ? images[0] : getFallbackImage(title);
  const visibleStack = stack.slice(0, 4);
  const extraStackCount = Math.max(0, stack.length - visibleStack.length);

  return (
    <article className={styles.card}>
      <Link href={href} className={styles.coverLink} aria-label={`Read write-up for ${title}`}>
        <div className={styles.coverMedia}>
          <Media
            priority={priority}
            aspectRatio="16 / 9"
            sizes="(max-width: 768px) 100vw, 480px"
            src={coverImage}
            alt={title}
          />
        </div>
      </Link>

      <div className={styles.body}>
        {(category || status) && (
          <div className={styles.metaRow}>
            {category ? (
              <Text variant="label-default-xs" onBackground="neutral-weak">
                {category}
              </Text>
            ) : (
              <span />
            )}
            {status && (
              <span className={getStatusClassName(status)}>
                <span className={styles.statusDot} aria-hidden="true" />
                {status}
              </span>
            )}
          </div>
        )}

        {title && (
          <SmartLink href={href} style={{ textDecoration: "none" }}>
            <Heading as="h3" wrap="balance" variant="heading-strong-m">
              {title}
            </Heading>
          </SmartLink>
        )}

        {description?.trim() && (
          <Text
            className={styles.summary}
            variant="body-default-s"
            onBackground="neutral-weak"
          >
            {description}
          </Text>
        )}

        {visibleStack.length > 0 && (
          <div className={styles.stackRow}>
            {visibleStack.map((tech) => (
              <Tag key={tech} size="s" variant="neutral">
                {tech}
              </Tag>
            ))}
            {extraStackCount > 0 && (
              <Tag size="s" variant="neutral">
                +{extraStackCount}
              </Tag>
            )}
          </div>
        )}

        <div className={styles.actions}>
          {content?.trim() ? (
            <SmartLink
              suffixIcon="arrowRight"
              style={{ margin: "0", width: "fit-content" }}
              href={href}
            >
              <Text variant="label-default-s">Read write-up</Text>
            </SmartLink>
          ) : (
            <span />
          )}
          <Flex gap="12" vertical="center">
            {repo && (
              <SmartLink
                prefixIcon="github"
                style={{ margin: "0", width: "fit-content" }}
                href={repo}
              >
                <Text variant="body-default-xs" onBackground="neutral-weak">
                  Source
                </Text>
              </SmartLink>
            )}
            {link && (
              <SmartLink
                prefixIcon="openLink"
                style={{ margin: "0", width: "fit-content" }}
                href={link}
              >
                <Text variant="body-default-xs" onBackground="neutral-weak">
                  {displayLink}
                </Text>
              </SmartLink>
            )}
          </Flex>
        </div>
      </div>
    </article>
  );
};
