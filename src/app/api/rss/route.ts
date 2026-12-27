import { getPosts } from "@/utils/utils";
import { baseURL, blog, person } from "@/resources";
import { NextResponse } from "next/server";

// Built once at build time: the Worker cannot read the posts folder at runtime.
export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const posts = getPosts(["src", "app", "blog", "posts"]);

  const sortedPosts = posts.sort((a, b) => {
    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  const safeTitle = escapeXml(blog.title);
  const safeDescription = escapeXml(blog.description);
  const safeEmail = escapeXml(person.email || "noreply@example.com");
  const safeName = escapeXml(person.name);

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${safeTitle}</title>
    <link>${baseURL}/blog</link>
    <description>${safeDescription}</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseURL}/api/rss" rel="self" type="application/rss+xml" />
    <managingEditor>${safeEmail} (${safeName})</managingEditor>
    <webMaster>${safeEmail} (${safeName})</webMaster>
    <image>
      <url>${baseURL}${person.avatar || "/images/avatar.jpg"}</url>
      <title>${safeTitle}</title>
      <link>${baseURL}/blog</link>
    </image>
    ${sortedPosts
      .map(
        (post) => `
    <item>
      <title>${escapeXml(post.metadata.title)}</title>
      <link>${baseURL}/blog/${escapeXml(post.slug)}</link>
      <guid>${baseURL}/blog/${escapeXml(post.slug)}</guid>
      <pubDate>${new Date(post.metadata.publishedAt).toUTCString()}</pubDate>
      <description><![CDATA[${post.metadata.summary.replace(/]]>/g, "]]]]><![CDATA[>")}]]></description>
      ${post.metadata.image ? `<enclosure url="${baseURL}${escapeXml(post.metadata.image)}" type="image/jpeg" />` : ""}
      ${post.metadata.tag ? `<category>${escapeXml(String(post.metadata.tag))}</category>` : ""}
      <author>${safeEmail} (${safeName})</author>
    </item>`,
      )
      .join("")}
  </channel>
</rss>`;

  return new NextResponse(rssXml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
