import { Fragment, type ReactNode } from 'react';

function renderInline(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx} className="font-semibold text-[#143526]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx} className="italic">{part.slice(1, -1)}</em>;
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

/**
 * XSS-safe rich text renderer: converts simple structured Markdown blocks
 * into pure React elements without using dangerouslySetInnerHTML.
 */
export function RichText({ content, className = '' }: { content: string; className?: string }) {
  const blocks = (content ?? '')
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  if (blocks.length === 0) return null;

  return (
    <div className={`cms-prose text-[#222825] ${className}`}>
      {blocks.map((block, index) => {
        if (block.startsWith('### ')) {
          return <h3 key={index} className="text-2xl font-semibold">{renderInline(block.slice(4))}</h3>;
        }
        if (block.startsWith('## ')) {
          return <h2 key={index} className="text-3xl font-semibold">{renderInline(block.slice(3))}</h2>;
        }
        if (block.startsWith('> ')) {
          return <blockquote key={index}>{renderInline(block.slice(2))}</blockquote>;
        }
        const lines = block.split('\n').map((l) => l.trim());
        if (lines.every((l) => l.startsWith('- ') || l.startsWith('• '))) {
          return (
            <ul key={index}>
              {lines.map((l, i) => (
                <li key={i}>{renderInline(l.slice(2))}</li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\.\s+/.test(l))) {
          return (
            <ol key={index}>
              {lines.map((l, i) => (
                <li key={i}>{renderInline(l.replace(/^\d+\.\s+/, ''))}</li>
              ))}
            </ol>
          );
        }
        return (
          <p key={index}>
            {lines.map((line, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                {renderInline(line)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
