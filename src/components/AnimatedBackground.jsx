import { motion } from 'framer-motion'
import './AnimatedBackground.css'

const blobs = [
  {
    id: 2,
    className: 'blob blob-white',
    animate: {
      x: ['-8%', '10%', '-5%', '-8%'],
      y: ['-10%', '8%', '-4%', '-10%'],
      scale: [1, 1.1, 1.04, 1],
    },
    duration: 20,
  },
  {
    id: 3,
    className: 'blob blob-white-soft',
    animate: {
      x: ['6%', '-8%', '5%', '6%'],
      y: ['5%', '-6%', '4%', '5%'],
      scale: [1.05, 0.96, 1.08, 1.05],
    },
    duration: 22,
  },
  {
    id: 4,
    className: 'blob blob-teal-edge',
    animate: {
      x: ['10%', '-6%', '8%', '10%'],
      y: ['-5%', '8%', '-4%', '-5%'],
      scale: [1, 1.12, 0.98, 1],
    },
    duration: 24,
  },
  {
    id: 5,
    className: 'blob blob-teal-edge-bottom',
    animate: {
      x: ['-6%', '8%', '-4%', '-6%'],
      y: ['6%', '-5%', '7%', '6%'],
      scale: [1.08, 0.94, 1.06, 1.08],
    },
    duration: 26,
  },
]

export default function AnimatedBackground() {
  return (
    <div className="animated-background" aria-hidden="true">
      <div className="background-base" />

      <motion.div
        className="background-photo-wrap"
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="background-photo" />
      </motion.div>

      <div className="background-tint" />
      <div className="background-gradient-shift" />

      {blobs.map((blob) => (
        <motion.div
          key={blob.id}
          className={blob.className}
          animate={blob.animate}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="background-overlay-round" />
      <div className="background-overlay-center" />
      <div className="background-overlay-edges" />
    </div>
  )
}
