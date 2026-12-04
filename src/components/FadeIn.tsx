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
};

export default function FadeIn({ as = 'div', children, className, style, delay = 0, duration = 0.7, x = 0, y = 30, id }: Props) {
  const reduce = useReducedMotion();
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
