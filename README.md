# Ircham.dev — Personal Portfolio & Engineering Hub

This is the source code for the personal website of **Ircham Aji**, a Software Engineer based in Jakarta. This platform serves as a comprehensive professional hub, showcasing his work, studies, technical skills, and writings. Built with a focus on clean architecture, performance, and a robust MDX-based content system.

## 🌟 About Ircham Aji

Ircham is a full stack web developer who thrives on solving complex problems with clean, efficient code. From building robust backends to crafting seamless frontends, he enjoys creating tech solutions that just work.

- **Role:** Software Engineer
- **Location:** Jakarta, Indonesia
- **Focus:** Product Engineering (Next.js, React, Swift, Django, PostgreSQL), AI & Agentic Systems, Self-hosting & Infra (Docker, Tailscale, Cloudflare), and Security by Design.
- **Contact:** contact@ircham.dev

## 🚀 Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **UI System:** [Once UI](https://once-ui.com) (Customized)
- **Styling:** SCSS Modules + CSS Variables (Design Tokens)
- **Content:** [MDX](https://mdxjs.com/) (Markdown with JSX) via `next-mdx-remote`
- **Formatting:** [Biome](https://biomejs.dev/)
- **Deployment:** [Cloudflare Workers](https://workers.cloudflare.com) via the [OpenNext adapter](https://opennext.js.org/cloudflare)

## 🏗️ Architecture

The project follows a modular structure designed for ease of content updates and design consistency.

```text
├── src/
│   ├── app/                # Next.js App Router (Routes & API)
│   │   ├── about/          # About, experience, studies & skills
│   │   ├── blog/           # Blog section (MDX-based)
│   │   ├── project/        # Projects section (MDX-based)
│   │   ├── gallery/        # Photo gallery (optional)
│   │   └── api/            # Backend functions (RSS, OG, Auth)
│   ├── components/         # Reusable UI components
│   ├── resources/          # CORE CONFIGURATION (Content & Styles)
│   │   ├── content.tsx     # Site content, bio, social links, experience
│   │   └── once-ui.config.ts # Theme, fonts, and feature flags
│   ├── types/              # TypeScript definitions
│   └── utils/              # Helper functions (MDX loader, reading time)
├── public/                 # Static assets (images, icons)
└── .env                    # Environment variables (Auth, API keys)
```

## 🛠️ Getting Started

### Prerequisites
- [Bun](https://bun.sh/) (package manager)
- Node.js 20+ (Next.js runtime)

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Install dependencies:
   ```bash
   bun install
   ```
3. Run the development server:
   ```bash
   bun run dev
   ```

## 📝 Content Management

Most of the website's content is managed without touching the core UI components.

### 1. Global Information (`src/resources/content.tsx`)
Single source of truth for:
- **Person:** Name, role, avatar, location (`location` IANA timezone + `locationLabel` display text), languages.
- **Work Experience & Studies:** Professional bio and background.
- **Technical Skills:** Grouped capabilities with icons.
- **Social Links:** GitHub, Email, etc.

### 2. Design & Features (`src/resources/once-ui.config.ts`)
Modify this file to:
- Toggle routes (e.g., enable/disable `/blog` or `/gallery`).
- Change themes (Brand/Accent colors, border styles).
- Configure SEO (Base URL, Schema data).
- Customize background effects (Dots, Grids, Gradients).

### 3. Adding Blog Posts & Projects
- **Blog:** Add `.mdx` files to `src/app/blog/posts/`.
- **Projects:** Add `.mdx` files to `src/app/project/projects/`. Optional frontmatter fields: `category`, `status`, `stack`, `featured`, `link`, `repo`.
- **Archive:** Older or drafted content can be found in `src/app/archive/`.

## ⚙️ Core Scripts

- `bun run dev`: Start development server.
- `bun run build`: Build for production.
- `bun run lint`: Run ESLint.
- `bun run biome-write`: Auto-format code using Biome.
- `bun run preview`: Build for Cloudflare and run it locally in the Workers runtime.
- `bun run deploy`: Build for Cloudflare and deploy the Worker (`wrangler.jsonc`).

Workers Builds (Cloudflare dashboard) uses `npx @opennextjs/cloudflare build` as the build command and `npx @opennextjs/cloudflare deploy` as the deploy command. Set `PAGE_ACCESS_PASSWORD` as a Worker secret only if a protected route is turned on.

## 🔒 Security & Optimization

- **Password Protection:** Routes can be protected by setting flags in `once-ui.config.ts` and configuring `PAGE_ACCESS_PASSWORD`.
- **SEO & Feeds:** Automatic Open Graph (OG) image generation via `src/app/api/og/generate/` and XML-escaped RSS feed at `/api/rss`.
- **Performance:** Next.js Server Components and optimized font loading via `next/font`.

## 📄 License

Distributed under the CC BY-NC 4.0 License. See `LICENSE` for more information.
