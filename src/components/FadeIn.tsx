import { motion, useReducedMotion } from 'framer-motion';
import type { CSSProperties, ElementType, ReactNode } from 'react';

type Tag = keyof JSX.IntrinsicElements;

// motion.create() components are cached per tag so they are not recreated on every render
const cache = new Map<Tag, ElementType>();
function motionFor(tag: Tag): ElementType {
  let c = cache.get(tag);
  if (!c) {
    c = motion.create(tag) as unknown as ElementType;
    cache.set(tag, c);
  }
  return c;
}

type Props = {
  as?: Tag;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  id?: string;
  /** For content on the first screen: a CSS animation that starts on the first frame and runs on the
   *  compositor, instead of waiting for an IntersectionObserver and a JS animation on a busy main thread.
   *  Same delay, duration, offset and easing. */
  css?: boolean;
};

export default function FadeIn({ as = 'div', children, className, style, delay = 0, duration = 0.7, x = 0, y = 30, id, css }: Props) {
  const reduce = useReducedMotion();
  if (css) {
    const Tag = as as ElementType;
    const anim = { ['--fx' as string]: `${x}px`, ['--fy' as string]: `${y}px`, animationDuration: `${duration}s`, animationDelay: `${delay}s` };
    return (
      <Tag id={id} className={`fade-in-css ${className ?? ''}`} style={{ ...style, ...anim }}>
        {children}
      </Tag>
    );
  }
  const M = motionFor(as);
  return (
    <M
      id={id}
      className={className}
      style={style}
      initial={reduce ? false : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </M>
  );
}
