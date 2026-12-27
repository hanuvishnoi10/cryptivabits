import React from 'react';
import { Link } from 'react-router-dom';
import type { DocBlock } from '../data/sitePagesData';

function renderInlineMarkdown(text: string): React.ReactNode {
  // Parse markdown [label](href) links into React Router Links or external anchors
  const parts: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIdx = 0;
  let m: RegExpExecArray | null;
  let k = 0;

  while ((m = regex.exec(text)) !== null) {
    if (m.index > lastIdx) {
      parts.push(text.slice(lastIdx, m.index));
    }
    const label = m[1];
    const href = m[2].trim();
    if (href.startsWith('/')) {
      parts.push(
        <Link
          key={`lnk-${k++}`}
          to={href}
          style={{ color: '#141413', textDecoration: 'underline', fontWeight: 600 }}
        >
          {label}
        </Link>,
      );
    } else {
      parts.push(
        <a
          key={`lnk-${k++}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#141413', textDecoration: 'underline', fontWeight: 600 }}
        >
          {label}
        </a>,
      );
    }
    lastIdx = regex.lastIndex;
  }

  if (lastIdx < text.length) {
    parts.push(text.slice(lastIdx));
  }

  return parts.length > 0 ? parts : text;
}

export const RichDocRenderer: React.FC<{ blocks: DocBlock[] }> = ({ blocks }) => {
  // Group consecutive 'li' items into <ul> lists
  const grouped: Array<{ type: 'ul'; items: string[] } | { type: 'block'; block: DocBlock }> = [];
  for (const block of blocks) {
    if (block.kind === 'li') {
      const last = grouped[grouped.length - 1];
      if (last && last.type === 'ul') {
        last.items.push(block.text);
      } else {
        grouped.push({ type: 'ul', items: [block.text] });
      }
    } else {
      grouped.push({ type: 'block', block });
    }
  }

  return (
    <div>
      {grouped.map((g, idx) => {
        if (g.type === 'ul') {
          return (
            <ul key={idx} style={{ paddingLeft: 24, margin: '10px 0 18px' }}>
              {g.items.map((item, i) => (
                <li key={i} style={{ marginBottom: 6 }}>
                  {renderInlineMarkdown(item)}
                </li>
              ))}
            </ul>
          );
        }

        const { kind, text } = g.block;
        if (kind === 'h1') {
          return (
            <h1 key={idx} style={{ marginTop: idx === 0 ? 0 : 28, fontSize: 32 }}>
              {renderInlineMarkdown(text)}
            </h1>
          );
        }
        if (kind === 'h2') {
          const secMatch = text.match(/^(\d+)\.\s/);
          return (
            <h2
              key={idx}
              id={secMatch ? `section-${secMatch[1]}` : undefined}
              style={{ marginTop: idx === 0 ? 0 : 28, fontSize: 22, scrollMarginTop: 90 }}
            >
              {renderInlineMarkdown(text)}
            </h2>
          );
        }
        if (kind === 'h3') {
          return (
            <h3 key={idx} style={{ fontSize: 16, fontWeight: 600, color: '#575550', margin: '8px 0 16px' }}>
              {renderInlineMarkdown(text)}
            </h3>
          );
        }
        if (kind === 'blockquote') {
          return (
            <blockquote
              key={idx}
              style={{
                margin: '14px 0',
                padding: '12px 18px',
                background: '#F4F3EF',
                borderLeft: '4px solid #141413',
                borderRadius: '0 8px 8px 0',
              }}
            >
              {renderInlineMarkdown(text)}
            </blockquote>
          );
        }
        return (
          <p key={idx} style={{ margin: '0 0 14px' }}>
            {renderInlineMarkdown(text)}
          </p>
        );
      })}
    </div>
  );
};
