import React, { ReactNode } from "react";
import { Column, Icon, Row, Text } from "@once-ui-system/core";

export interface DisclaimerBannerProps {
  title?: string;
  children: ReactNode;
}

/**
 * Subtle warning-tinted callout for personal-use or sensitive project notices.
 */
export function DisclaimerBanner({
  title = "Disclaimer",
  children,
}: DisclaimerBannerProps) {
  return (
    <aside
      role="note"
      aria-label={title}
      style={{
        width: "100%",
        borderRadius: "var(--radius-m)",
        border: "1px solid var(--warning-alpha-medium)",
        background: "var(--warning-alpha-weak)",
        padding: "var(--static-space-16)",
        margin: "var(--static-space-4) 0 var(--static-space-8)",
      }}
    >
      <Column gap="4">
        <Row gap="8" vertical="center">
          <Icon name="warning" size="xs" style={{ color: "var(--warning-on-background-medium)" }} />
          <Text
            variant="label-default-s"
            style={{ color: "var(--warning-on-background-medium)" }}
          >
            {title}
          </Text>
        </Row>
        <Text
          as="div"
          variant="body-default-s"
          onBackground="neutral-medium"
          style={{ lineHeight: "165%" }}
        >
          {children}
        </Text>
      </Column>
    </aside>
  );
}
