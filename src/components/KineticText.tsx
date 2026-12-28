import { motion, useReducedMotion } from 'framer-motion';

interface KineticTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  className?: string;
  delay?: number;
  stagger?: number;
  highlightWords?: string[];
  highlightClassName?: string;
  immediate?: boolean;
}

export function KineticText({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  stagger = 0.045,
  highlightWords = [],
  highlightClassName = 'text-[#32A9FF]',
  immediate = false,
}: KineticTextProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');
  const normalizedHighlights = new Set(
    highlightWords.map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, '')),
  );

  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {words.map((word, idx) => {
          const clean = word.toLowerCase().replace(/[^a-z0-9]/g, '');
          const isHighlight = normalizedHighlights.has(clean);
          return (
            <span key={`${word}-${idx}`} className={isHighlight ? highlightClassName : ''}>
              {word}
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {words.map((word, idx) => {
        const clean = word.toLowerCase().replace(/[^a-z0-9]/g, '');
        const isHighlight = normalizedHighlights.has(clean);
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em]"
          >
            <motion.span
              className={`inline-block will-change-transform ${isHighlight ? highlightClassName : ''}`}
              initial={{ y: '108%', opacity: 0.001 }}
              {...(immediate
                ? { animate: { y: '0%', opacity: 1 } }
                : {
                    whileInView: { y: '0%', opacity: 1 },
                    viewport: { once: true, amount: 0.2 },
                  })}
              transition={{
                duration: 0.72,
                delay: delay + idx * stagger,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
