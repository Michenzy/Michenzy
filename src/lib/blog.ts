import fs from 'node:fs';
import path from 'node:path';

export interface BlogHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export type BlogBlock =
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; id: string; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'blockquote'; text: string }
  | { type: 'callout'; title: string; text: string }
  | { type: 'code'; language: string; code: string };

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  featuredMetric: string;
  readingTimeMinutes: number;
}

export interface BlogPost extends BlogPostMeta {
  blocks: BlogBlock[];
  headings: BlogHeading[];
}

const BLOG_DIR = path.join(process.cwd(), 'src', 'content', 'blog');

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function parseFrontmatter(raw: string): {
  meta: Record<string, string | string[]>;
  content: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { meta: {}, content: raw };
  }

  const [, frontmatterBlock, content] = match;
  const meta: Record<string, string | string[]> = {};

  for (const line of frontmatterBlock.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;

    const key = trimmed.slice(0, colonIdx).trim();
    const rawValue = trimmed.slice(colonIdx + 1).trim();

    if (rawValue.startsWith('[') && rawValue.endsWith(']')) {
      meta[key] = rawValue
        .slice(1, -1)
        .split(',')
        .map((item) => item.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean);
    } else {
      meta[key] = rawValue.replace(/^['"]|['"]$/g, '');
    }
  }

  return { meta, content };
}

function parseMarkdownToBlocks(content: string): {
  blocks: BlogBlock[];
  headings: BlogHeading[];
} {
  const lines = content.split(/\r?\n/);
  const blocks: BlogBlock[] = [];
  const headings: BlogHeading[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const language = trimmed.slice(3).trim() || 'text';
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      blocks.push({ type: 'code', language, code: codeLines.join('\n') });
      continue;
    }

    // H2
    if (trimmed.startsWith('## ')) {
      const text = trimmed.slice(3).trim();
      const id = slugifyHeading(text);
      headings.push({ id, text, level: 2 });
      blocks.push({ type: 'h2', id, text });
      i++;
      continue;
    }

    // H3
    if (trimmed.startsWith('### ')) {
      const text = trimmed.slice(4).trim();
      const id = slugifyHeading(text);
      headings.push({ id, text, level: 3 });
      blocks.push({ type: 'h3', id, text });
      i++;
      continue;
    }

    // Callout (> **Takeaway:** ...)
    if (trimmed.startsWith('> [!')) {
      const titleMatch = trimmed.match(/^> \[!(\w+)\]\s*(.*)$/);
      const title = titleMatch?.[1]
        ? titleMatch[1].charAt(0).toUpperCase() +
          titleMatch[1].slice(1).toLowerCase()
        : 'Key Takeaway';
      const textLines: string[] = [];
      if (titleMatch?.[2]) textLines.push(titleMatch[2]);
      i++;
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        textLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({
        type: 'callout',
        title,
        text: textLines.join(' ').trim(),
      });
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({ type: 'blockquote', text: quoteLines.join(' ').trim() });
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    // Paragraph (join contiguous non-empty lines)
    const paraLines: string[] = [trimmed];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('```') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push({ type: 'p', text: paraLines.join(' ') });
  }

  return { blocks, headings };
}

function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.ceil(words / 210));
}

export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.md'));

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, '');
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');
    const { meta, content } = parseFrontmatter(raw);

    return {
      slug,
      title: String(meta.title ?? slug),
      description: String(meta.description ?? ''),
      date: String(meta.date ?? '2026-12-01'),
      category: String(meta.category ?? 'Growth'),
      tags: Array.isArray(meta.tags) ? meta.tags : [],
      featuredMetric: String(meta.featuredMetric ?? ''),
      readingTimeMinutes: estimateReadingTime(content),
    };
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | null {
  const safeSlug = path.basename(slug);
  const fullPath = path.join(BLOG_DIR, `${safeSlug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, 'utf8');
  const { meta, content } = parseFrontmatter(raw);
  const { blocks, headings } = parseMarkdownToBlocks(content);

  return {
    slug: safeSlug,
    title: String(meta.title ?? safeSlug),
    description: String(meta.description ?? ''),
    date: String(meta.date ?? '2026-12-01'),
    category: String(meta.category ?? 'Growth'),
    tags: Array.isArray(meta.tags) ? meta.tags : [],
    featuredMetric: String(meta.featuredMetric ?? ''),
    readingTimeMinutes: estimateReadingTime(content),
    blocks,
    headings,
  };
}

export function getAllPostSlugs(): string[] {
  return getAllPosts().map((post) => post.slug);
}
