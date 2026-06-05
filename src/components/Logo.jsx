import { motion } from 'framer-motion'
import './Logo.css'

export default function Logo() {
  return (
    <motion.div
      className="logo-container"
      initial={{ opacity: 0, y: 36, scale: 0.9, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="logo-glow"
        animate={{
          opacity: [0.35, 0.7, 0.35],
          scale: [0.94, 1.08, 0.94],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />

      <motion.div
        className="logo-shine"
        animate={{ x: ['-130%', '230%'] }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: 'easeInOut',
          repeatDelay: 4.5,
        }}
        aria-hidden="true"
      />

      <motion.img
        src="/logo-m-hd.png"
        alt="MOBLARCH"
        className="logo-img"
        width={605}
        height={349}
        draggable={false}
        animate={{ scale: [1, 1.018, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />
    </motion.div>
  )
}
