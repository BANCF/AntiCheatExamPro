import React, { useMemo, useState, useEffect } from 'react';

interface MathRendererProps {
  text?: string | null;
  className?: string;
  block?: boolean;
}

type KatexInstance = {
  renderToString: (tex: string, options?: Record<string, unknown>) => string;
};

let katexModule: KatexInstance | null = null;
let katexPromise: Promise<KatexInstance> | null = null;

function loadKatex(): Promise<KatexInstance> {
  if (katexModule) return Promise.resolve(katexModule);
  if (!katexPromise) {
    katexPromise = Promise.all([
      import('katex'),
      import('katex/dist/katex.min.css')
    ]).then(([mod]) => {
      katexModule = mod.default;
      return katexModule;
    });
  }
  return katexPromise;
}

const MathBlockRenderer: React.FC<{
  segments: { type: 'text' | 'inline-math' | 'block-math'; value: string }[];
  className: string;
  block: boolean;
}> = ({ segments, className, block }) => {
  const [katexReady, setKatexReady] = useState<boolean>(() => katexModule !== null);

  useEffect(() => {
    if (katexModule) return;
    let active = true;
    loadKatex().then(() => {
      if (active) setKatexReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const renderMathHtml = (mathCode: string, displayMode: boolean) => {
    if (!katexModule) return mathCode;
    try {
      return katexModule.renderToString(mathCode.trim(), {
        displayMode,
        throwOnError: false,
        output: 'htmlAndMathml'
      });
    } catch {
      return mathCode;
    }
  };

  return (
    <span className={`${block ? 'block' : 'inline'} ${className}`}>
      {segments.map((segment, idx) => {
        if (segment.type === 'block-math') {
          if (!katexReady) {
            return (
              <span key={idx} className="block my-2 text-center font-mono text-xs text-slate-700">
                {segment.value}
              </span>
            );
          }
          return (
            <span
              key={idx}
              className="block my-2 text-center overflow-x-auto py-1"
              dangerouslySetInnerHTML={{
                __html: renderMathHtml(segment.value, true)
              }}
            />
          );
        }

        if (segment.type === 'inline-math') {
          if (!katexReady) {
            return (
              <span key={idx} className="inline-block mx-0.5 font-mono text-[0.95em]">
                {segment.value}
              </span>
            );
          }
          return (
            <span
              key={idx}
              className="inline-block mx-0.5 align-middle"
              dangerouslySetInnerHTML={{
                __html: renderMathHtml(segment.value, false)
              }}
            />
          );
        }

        return (
          <span key={idx}>
            {segment.value.includes('\n') ? (
              segment.value.split('\n').map((line, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </React.Fragment>
              ))
            ) : (
              segment.value
            )}
          </span>
        );
      })}
    </span>
  );
};

/**
 * Parses a string containing LaTeX markers ($...$, $$...$$, \(...\), \[...\])
 * and renders both text and KaTeX math safely (lazy-loading KaTeX only when math is present).
 */
const MathRendererComponent: React.FC<MathRendererProps> = ({
  text = '',
  className = '',
  block = false
}) => {
  const content = text || '';

  const parsedSegments = useMemo(() => {
    if (!content) return [];

    // Instant fast-path for plain text (no LaTeX markers: zero regex overhead!)
    if (!content.includes('$') && !content.includes('\\(') && !content.includes('\\[')) {
      return [{ type: 'text' as const, value: content }];
    }

    // Regex to capture LaTeX markers
    const regex = /(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\$(?!\s)[\s\S]*?(?<!\s)\$|\\\([\s\S]*?\\\))/g;

    const parts: { type: 'text' | 'inline-math' | 'block-math'; value: string }[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(content)) !== null) {
      if (match.index > lastIndex) {
        parts.push({
          type: 'text',
          value: content.slice(lastIndex, match.index)
        });
      }

      const raw = match[0];
      if (raw.startsWith('$$') && raw.endsWith('$$')) {
        parts.push({
          type: 'block-math',
          value: raw.slice(2, -2)
        });
      } else if (raw.startsWith('\\[') && raw.endsWith('\\]')) {
        parts.push({
          type: 'block-math',
          value: raw.slice(2, -2)
        });
      } else if (raw.startsWith('\\(') && raw.endsWith('\\)')) {
        parts.push({
          type: 'inline-math',
          value: raw.slice(2, -2)
        });
      } else if (raw.startsWith('$') && raw.endsWith('$')) {
        parts.push({
          type: 'inline-math',
          value: raw.slice(1, -1)
        });
      }

      lastIndex = regex.lastIndex;
    }

    if (lastIndex < content.length) {
      parts.push({
        type: 'text',
        value: content.slice(lastIndex)
      });
    }

    return parts;
  }, [content]);

  if (!content) return null;

  // If no math markers found, render plain text with zero hooks/effects overhead
  if (parsedSegments.length === 1 && parsedSegments[0].type === 'text') {
    const textVal = parsedSegments[0].value;
    if (!textVal.includes('\n')) {
      return <span className={`inline-block ${className}`}>{textVal}</span>;
    }
    return (
      <span className={`inline-block ${className}`}>
        {textVal.split('\n').map((line, i) => (
          <React.Fragment key={i}>
            {i > 0 && <br />}
            {line}
          </React.Fragment>
        ))}
      </span>
    );
  }

  return (
    <MathBlockRenderer
      segments={parsedSegments}
      className={className}
      block={block}
    />
  );
};

export const MathRenderer = React.memo(MathRendererComponent);
