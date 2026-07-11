import { motion } from 'framer-motion';

export default function GlowOrb({ className = '', color = 'from-indigo-500 to-purple-500', size = 400 }) {
  return (
    <motion.div
      animate={{
        x: [0, 30, -20, 0],
        y: [0, -30, 20, 0],
      }}
      transition={{
        duration: 10,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={`absolute rounded-full blur-[100px] opacity-20 ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, var(--tw-gradient-from), var(--tw-gradient-to))`,
      }}
    >
      <div
        className={`w-full h-full rounded-full bg-gradient-to-br ${color}`}
      />
    </motion.div>
  );
}
