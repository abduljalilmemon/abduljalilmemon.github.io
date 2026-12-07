import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useLayoutEffect, useRef, type CSSProperties } from 'react';

type Props = { text: string; className?: string; style?: CSSProperties };

/**
 * Character-by-character reveal driven by scroll. Words stay together so lines never break mid-word.
 * Each character fades from 0.2 to 1 over its own slice of the scroll range. One CSS variable (--p,
 * the scroll progress) drives every character through calc(), so scrolling updates one style
 * property instead of hundreds of animated elements. Screen readers get the plain text once.
 */
export default function AnimatedText({ text, className, style }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });
  const setP = (v: number) => ref.current?.style.setProperty('--p', String(v));
  useMotionValueEvent(scrollYProgress, 'change', setP);
  useLayoutEffect(() => setP(scrollYProgress.get()));

  if (reduce) {
    return (
      <p className={className} style={style}>
        {text}
      </p>
    );
  }

  const words = text.split(' ');
  const total = text.length;
  let pos = 0;
  return (
    <p ref={ref} className={className} style={{ ...style, ['--p' as string]: 0 }}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wi) => {
          const start = pos;
          pos += word.length + 1;
          return (
            <span key={wi}>
              <span className="inline-block">
                {word.split('').map((c, ci) => (
                  <span key={ci} style={{ opacity: `clamp(0.2, calc(0.2 + 0.8 * (var(--p) * ${total} - ${start + ci})), 1)` }}>
                    {c}
                  </span>
                ))}
              </span>
              {wi < words.length - 1 ? ' ' : null}
            </span>
          );
        })}
      </span>
    </p>
  );
}
