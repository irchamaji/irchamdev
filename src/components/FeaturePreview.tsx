"use client";

import { useEffect, useRef, useState } from "react";
import { IconButton, Row, Tag, Text } from "@once-ui-system/core";
import styles from "./FeaturePreview.module.scss";

export interface FeaturePreviewProps {
  /** Path to .gif, .mp4, .webm, .webp, or static image under /public */
  src: string;
  /** Accessible alt / description of what the preview demonstrates */
  alt: string;
  /** Optional short feature label displayed in the caption bar */
  label?: string;
  /** Optional caption shown under the preview frame */
  caption?: string;
  /** Optional poster image shown before video playback */
  poster?: string;
}

const VIDEO_EXTENSIONS = /\.(mp4|webm|mov)(\?.*)?$/i;

export function FeaturePreview({
  src,
  alt,
  label,
  caption,
  poster,
}: FeaturePreviewProps) {
  const isVideo = VIDEO_EXTENSIONS.test(src);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!isVideo || !videoRef.current) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      videoRef.current.pause();
      setPaused(true);
    }
  }, [isVideo]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  return (
    <figure className={styles.frame}>
      <div className={styles.mediaWrap}>
        {isVideo ? (
          <>
            <video
              ref={videoRef}
              className={styles.media}
              src={src}
              poster={poster}
              aria-label={alt}
              autoPlay
              loop
              muted
              playsInline
            />
            <div className={styles.controlBtn}>
              <IconButton
                size="s"
                variant="secondary"
                icon={paused ? "play" : "pause"}
                aria-label={paused ? `Play ${alt}` : `Pause ${alt}`}
                tooltip={paused ? "Play preview" : "Pause preview"}
                onClick={togglePlayback}
              />
            </div>
          </>
        ) : (
          // Native <img> keeps animated GIFs unoptimized so frames stay intact.
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className={styles.media}
          />
        )}
      </div>

      {(label || caption) && (
        <figcaption className={styles.captionBar}>
          <Row gap="8" vertical="center" wrap>
            {label && (
              <Tag size="s" variant="brand">
                {label}
              </Tag>
            )}
            {caption && (
              <Text variant="body-default-xs" onBackground="neutral-weak">
                {caption}
              </Text>
            )}
          </Row>
        </figcaption>
      )}
    </figure>
  );
}
