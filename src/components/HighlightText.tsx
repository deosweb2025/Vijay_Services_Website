import type { ReactNode } from 'react';

interface KeywordHighlightProps {
  children: ReactNode;
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Emphasizes local "in Kolkata" SEO keywords using bold <strong> text only.
 */
export function KeywordHighlight({
  children,
  variant = 'light',
  className = '',
}: KeywordHighlightProps) {
  const baseClass = variant === 'dark' ? 'kw-highlight-dark font-bold' : 'kw-highlight font-bold';
  return <strong className={`${baseClass} ${className}`.trim()}>{children}</strong>;
}

const KOLKATA_KEYWORD_REGEX =
  /((?:[A-Za-z0-9/&+-]+\s+){0,4}in\s+Kolkata(?:\s*&\s*nearby\s+areas)?|Kolkata['’]s\s+Best\s+[A-Za-z\s&]+|Same-Day\s+Doorstep\s+Repair\s+in\s+Kolkata)/gi;

interface HighlightedTextProps {
  text: string;
  variant?: 'light' | 'dark';
}

/**
 * Renders plain copy while wrapping "in Kolkata" keyword phrases in <KeywordHighlight>.
 */
export function HighlightedText({ text, variant = 'light' }: HighlightedTextProps) {
  const parts = text.split(KOLKATA_KEYWORD_REGEX);
  if (parts.length === 1) return <>{text}</>;

  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <KeywordHighlight key={index} variant={variant}>
            {part}
          </KeywordHighlight>
        ) : (
          part
        )
      )}
    </>
  );
}
