import { motion } from 'framer-motion'
import './BrandName.css'

const letters = 'MOBLARCH'.split('')

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.55 },
  },
}

const letterVariants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function BrandName() {
  return (
    <div className="brand-name-wrap">
      <motion.div
        className="brand-name-shimmer"
        animate={{ x: ['-120%', '220%'] }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: 'easeInOut',
          repeatDelay: 5,
        }}
        aria-hidden="true"
      />

      <motion.h1
        className="brand-name"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {letters.map((letter, index) => (
          <motion.span
            key={`${letter}-${index}`}
            className="brand-letter"
            variants={letterVariants}
          >
            {letter}
          </motion.span>
        ))}
      </motion.h1>
    </div>
  )
}
