import fs from 'node:fs';
import path from 'node:path';

export interface BlogHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogStep {
  id: string;
  name: string;
  text: string;
}

export type BlogBlock =
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; id: string; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'blockquote'; text: string }
  | { type: 'callout'; title: string; text: string }
  | { type: 'code'; language: string; code: string }
  | { type: 'table'; headers: string[]; rows: string[][] };

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated: string;
  tldr: string;
  category: string;
  tags: string[];
  featuredMetric: string;
  readingTimeMinutes: number;
  wordCount: number;
}

export interface BlogPost extends BlogPostMeta {
  blocks: BlogBlock[];
  headings: BlogHeading[];
  faqs: BlogFaq[];
  steps: BlogStep[];
  rawContent: string;
}

const BLOG_DIR = path.join(process.cwd(), 'src', 'content', 'blog');

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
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

    // Callout (> [!NOTE] ...)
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

    // GFM Markdown table (header row followed by separator row)
    if (
      trimmed.startsWith('|') &&
      i + 1 < lines.length &&
      /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(lines[i + 1].trim())
    ) {
      const splitRow = (row: string) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((cell) => cell.trim());

      const headers = splitRow(trimmed);
      const rows: string[][] = [];
      i += 2; // skip header and separator
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      blocks.push({ type: 'table', headers, rows });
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
      !lines[i].trim().startsWith('|') &&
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

function extractFaqs(blocks: BlogBlock[]): BlogFaq[] {
  const faqHeadingIndex = blocks.findIndex(
    (block) =>
      block.type === 'h2' && /^frequently asked questions$/i.test(block.text.trim())
  );
  if (faqHeadingIndex === -1) return [];

  const faqs: BlogFaq[] = [];
  let i = faqHeadingIndex + 1;

  while (i < blocks.length) {
    const block = blocks[i];
    if (block.type === 'h2') break;
    if (block.type === 'h3') {
      const question = stripInlineMarkdown(block.text);
      const answerParts: string[] = [];
      i++;
      while (i < blocks.length) {
        const next = blocks[i];
        if (next.type === 'h2' || next.type === 'h3') break;
        if (next.type === 'p') {
          answerParts.push(stripInlineMarkdown(next.text));
        }
        i++;
      }
      const answer = answerParts.join(' ').trim();
      if (question && answer) {
        faqs.push({ question, answer });
      }
      continue;
    }
    i++;
  }

  return faqs;
}

function extractHowToSteps(blocks: BlogBlock[]): BlogStep[] {
  const steps: BlogStep[] = [];

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (block.type !== 'h2') continue;
    const match = block.text.trim().match(/^step\s+\d+:\s*(.+)$/i);
    if (!match) continue;

    const name = stripInlineMarkdown(match[1]);
    const textParts: string[] = [];

    for (let j = i + 1; j < blocks.length; j++) {
      const next = blocks[j];
      if (next.type === 'h2') break;
      if (next.type === 'p') {
        textParts.push(stripInlineMarkdown(next.text));
      } else if (next.type === 'ul' || next.type === 'ol') {
        textParts.push(next.items.slice(0, 2).map(stripInlineMarkdown).join(' '));
      }
      if (textParts.join(' ').length >= 240) break;
    }

    const joined = textParts.join(' ').trim();
    const text =
      joined.length > 280 ? `${joined.slice(0, 277).trimEnd()}...` : joined;
    if (name && text) {
      steps.push({ id: block.id, name, text });
    }
  }

  return steps;
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function estimateReadingTime(wordCount: number): number {
  return Math.max(3, Math.ceil(wordCount / 210));
}

function parseMetaFromFile(slug: string, raw: string): {
  meta: BlogPostMeta;
  content: string;
} {
  const { meta, content } = parseFrontmatter(raw);
  const words = countWords(content);
  const description = String(meta.description ?? '');
  const date = String(meta.date ?? '2026-12-01');

  return {
    meta: {
      slug,
      title: String(meta.title ?? slug),
      description,
      date,
      updated: String(meta.updated ?? date),
      tldr: String(meta.tldr ?? description),
      category: String(meta.category ?? 'Growth'),
      tags: Array.isArray(meta.tags) ? meta.tags : [],
      featuredMetric: String(meta.featuredMetric ?? ''),
      readingTimeMinutes: estimateReadingTime(words),
      wordCount: words,
    },
    content: content.trim(),
  };
}

export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.md'));

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, '');
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');
    return parseMetaFromFile(slug, raw).meta;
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
  const { meta, content } = parseMetaFromFile(safeSlug, raw);
  const { blocks, headings } = parseMarkdownToBlocks(content);
  const faqs = extractFaqs(blocks);
  const steps = extractHowToSteps(blocks);

  return {
    ...meta,
    blocks,
    headings,
    faqs,
    steps,
    rawContent: content,
  };
}

export function getAllPostSlugs(): string[] {
  return getAllPosts().map((post) => post.slug);
}

export function getAllPostsFull(): BlogPost[] {
  return getAllPostSlugs()
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
