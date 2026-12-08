import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export default function Reveal({ children, index = 0, className = '', as = 'div' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' });
  const MotionTag = motion[as] || motion.div;

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={{ opacity: 0, filter: 'blur(10px)', y: 12 }}
      animate={inView ? { opacity: 1, filter: 'blur(0px)', y: 0 } : undefined}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}
