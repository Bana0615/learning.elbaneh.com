// --- React ---
import React from 'react';

// --- Next / Framework ---
import Link from 'next/link';

// --- Components ---
import { CodeModal } from '@/components/courses/CodeModal';

// --- Lib ---
import {
  buildPreviewUrl,
  isLocalCodeFileUrl,
  isLocalStaticAppUrl,
  type PreviewContext,
} from '@/lib/preview';

interface MarkdownContentProps {
  content: string;
  courseContext?: PreviewContext;
}

type BlockNode =
  | { type: 'heading'; level: number; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'code'; language: string; code: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'blockquote'; text: string }
  | { type: 'hr' };

function parseBlocks(markdown: string): BlockNode[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: BlockNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed === '') {
      i += 1;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const language = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push({ type: 'code', language, code: codeLines.join('\n') });
      continue;
    }

    if (/^---+$/.test(trimmed)) {
      blocks.push({ type: 'hr' });
      i += 1;
      continue;
    }

    const headingMatch = /^(#{1,6})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      blocks.push({
        type: 'heading',
        level: headingMatch[1].length,
        text: headingMatch[2].trim(),
      });
      i += 1;
      continue;
    }

    if (trimmed.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push({ type: 'blockquote', text: quoteLines.join(' ') });
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    const paragraphLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('```') &&
      !/^(#{1,6})\s+/.test(lines[i].trim()) &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('> ') &&
      !/^---+$/.test(lines[i].trim())
    ) {
      paragraphLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push({ type: 'paragraph', text: paragraphLines.join(' ') });
  }

  return blocks;
}

const INLINE_TOKEN_REGEX =
  /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

function renderInline(
  text: string,
  keyPrefix: string,
  courseContext?: PreviewContext
): React.ReactNode[] {
  const parts = text.split(INLINE_TOKEN_REGEX);
  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;

    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={key}
          className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[0.875em] text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={key} className="font-semibold text-zinc-950 dark:text-zinc-50">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={key} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }

    const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isExternal = /^https?:\/\//.test(href);

      if (!isExternal && isLocalCodeFileUrl(href)) {
        return (
          <CodeModal key={key} href={href}>
            {renderInline(label, `${key}-label`, courseContext)}
          </CodeModal>
        );
      }

      if (!isExternal && isLocalStaticAppUrl(href)) {
        const previewHref = buildPreviewUrl(href, {
          title: label.replace(/`/g, ''),
          context: courseContext,
        });
        return (
          <Link
            key={key}
            href={previewHref}
            className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
            {renderInline(label, `${key}-label`, courseContext)}
          </Link>
        );
      }

      return (
        <a
          key={key}
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
          {renderInline(label, `${key}-label`, courseContext)}
        </a>
      );
    }

    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

/**
 * Lightweight build-time Markdown renderer for course notes and code snippets.
 */
export function MarkdownContent({
  content,
  courseContext,
}: MarkdownContentProps): React.JSX.Element {
  const blocks = parseBlocks(content);

  return (
    <div className="space-y-5 text-zinc-700 leading-7 dark:text-zinc-300">
      {blocks.map((block, index) => {
        const key = `block-${block.type}-${index}`;

        switch (block.type) {
          case 'heading': {
            if (block.level === 1) {
              return (
                <h1
                  key={key}
                  className="pt-4 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {renderInline(block.text, key, courseContext)}
                </h1>
              );
            }
            if (block.level === 2) {
              return (
                <h2
                  key={key}
                  className="border-b border-zinc-200 pb-2 pt-4 text-2xl font-semibold tracking-tight text-zinc-950 dark:border-zinc-800 dark:text-zinc-50">
                  {renderInline(block.text, key, courseContext)}
                </h2>
              );
            }
            if (block.level === 3) {
              return (
                <h3
                  key={key}
                  className="pt-3 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {renderInline(block.text, key, courseContext)}
                </h3>
              );
            }
            return (
              <h4
                key={key}
                className="pt-2 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                {renderInline(block.text, key, courseContext)}
              </h4>
            );
          }

          case 'paragraph':
            return <p key={key}>{renderInline(block.text, key, courseContext)}</p>;

          case 'code':
            return (
              <div
                key={key}
                className="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-950 dark:border-zinc-800">
                {block.language && (
                  <div className="border-b border-zinc-800 px-4 py-1.5 font-mono text-xs text-zinc-400">
                    {block.language}
                  </div>
                )}
                <pre className="overflow-x-auto p-4 font-mono text-sm leading-6 text-zinc-100">
                  <code>{block.code}</code>
                </pre>
              </div>
            );

          case 'ul':
            return (
              <ul key={key} className="list-disc space-y-2 pl-6">
                {block.items.map((item, itemIdx) => (
                  <li key={`${key}-item-${itemIdx}`}>
                    {renderInline(item, `${key}-item-${itemIdx}`, courseContext)}
                  </li>
                ))}
              </ul>
            );

          case 'ol':
            return (
              <ol key={key} className="list-decimal space-y-2 pl-6">
                {block.items.map((item, itemIdx) => (
                  <li key={`${key}-item-${itemIdx}`}>
                    {renderInline(item, `${key}-item-${itemIdx}`, courseContext)}
                  </li>
                ))}
              </ol>
            );

          case 'blockquote':
            return (
              <blockquote
                key={key}
                className="border-l-2 border-zinc-300 pl-4 italic text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
                {renderInline(block.text, key, courseContext)}
              </blockquote>
            );

          case 'hr':
            return <hr key={key} className="border-zinc-200 dark:border-zinc-800" />;
        }
      })}
    </div>
  );
}
