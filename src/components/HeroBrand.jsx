import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import Logo from './Logo'
import BrandName from './BrandName'
import './HeroBrand.css'

const floatTransition = {
  duration: 7,
  repeat: Infinity,
  ease: 'easeInOut',
}

export default function HeroBrand() {
  const ref = useRef(null)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [5, -5]), {
    stiffness: 120,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 120,
    damping: 20,
  })

  const handleMouseMove = (event) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    pointerX.set((event.clientX - (rect.left + rect.width / 2)) / rect.width)
    pointerY.set((event.clientY - (rect.top + rect.height / 2)) / rect.height)
  }

  const handleMouseLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className="hero-brand"
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="hero-brand-float"
        animate={{ y: [0, -10, 0] }}
        transition={floatTransition}
      >
        <Logo />
        <BrandName />
      </motion.div>
    </motion.div>
  )
}
