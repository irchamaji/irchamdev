"use client";

import { useEffect, useState } from "react";
import styles from "./RotatingText.module.scss";

interface RotatingTextProps {
  words: string[];
  interval?: number;
}

export function RotatingText({ words, interval = 2000 }: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);

  useEffect(() => {
    if (words.length < 2) return;
    const id = setInterval(() => {
      setIndex((current) => {
        setPrev(current);
        return (current + 1) % words.length;
      });
    }, interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className={styles.root}>
      <span className={styles.srOnly}>{words[0]}</span>
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden="true"
          className={styles.word}
          data-state={i === index ? "active" : i === prev ? "leaving" : "waiting"}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
