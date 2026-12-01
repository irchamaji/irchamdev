import fs from "fs";
import path from "path";
import matter from "gray-matter";

type Team = {
  name: string;
  role: string;
  avatar: string;
  linkedIn?: string;
};

export type PostMetadata = {
  title: string;
  subtitle?: string;
  publishedAt: string;
  summary: string;
  image?: string;
  images: string[];
  imageAlts?: string[];
  tag?: string;
  category?: string;
  status?: string;
  stack?: string[];
  featured?: boolean;
  disclaimer?: string;
  team: Team[];
  link?: string;
  repo?: string;
};

import { notFound } from "next/navigation";

/**
 * Estimates reading time in minutes from raw MDX content (200 words/min).
 */
export function getReadingTime(content: string): string {
  const plainText = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_`>\-\[\]()]/g, " ");
  const wordCount = plainText.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(wordCount / 200));
  return `${minutes} min read`;
}

function getMDXFiles(dir: string) {
  if (!fs.existsSync(dir)) {
    notFound();
  }

  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

function readMDXFile(filePath: string) {
  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const rawContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(rawContent);

  const metadata: PostMetadata = {
    title: data.title || "",
    subtitle: data.subtitle || "",
    publishedAt: data.publishedAt,
    summary: data.summary || "",
    image: data.image || "",
    images: data.images || [],
    imageAlts: Array.isArray(data.imageAlts) ? data.imageAlts : [],
    tag: data.tag || "",
    category: data.category || "",
    status: data.status || "",
    stack: Array.isArray(data.stack) ? data.stack : [],
    featured: Boolean(data.featured),
    disclaimer: data.disclaimer || "",
    team: data.team || [],
    link: data.link || "",
    repo: data.repo || "",
  };

  return { metadata, content };
}

function getMDXData(dir: string) {
  const mdxFiles = getMDXFiles(dir);
  return mdxFiles.map((file) => {
    const { metadata, content } = readMDXFile(path.join(dir, file));
    const slug = path.basename(file, path.extname(file));

    return {
      metadata,
      slug,
      content,
      readingTime: getReadingTime(content),
    };
  });
}

export function getPosts(customPath = ["", "", "", ""]) {
  const postsDir = path.join(process.cwd(), ...customPath);
  return getMDXData(postsDir);
}
