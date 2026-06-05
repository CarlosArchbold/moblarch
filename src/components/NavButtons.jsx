import { motion } from 'framer-motion'
import './NavButtons.css'

const buttons = [
  {
    id: 'mobiliario',
    label: 'Mobiliario',
    gradient: 'linear-gradient(135deg, #4DB8B2 0%, #36A9A3 100%)',
    shadow: 'rgba(54, 169, 163, 0.45)',
  },
  {
    id: 'inmobiliario',
    label: 'Inmobiliario',
    gradient: 'linear-gradient(135deg, #2E948E 0%, #1F7570 100%)',
    shadow: 'rgba(31, 117, 112, 0.5)',
  },
  {
    id: 'disenos',
    label: 'Diseños Arquitectónicos',
    gradient: 'linear-gradient(135deg, #1A5C58 0%, #0D3D3A 100%)',
    shadow: 'rgba(13, 61, 58, 0.55)',
    multiline: true,
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 1.4 },
  },
}

const buttonVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function NavButtons() {
  return (
    <motion.nav
      className="nav-buttons"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      aria-label="Navegación principal"
    >
      {buttons.map((btn) => (
        <motion.button
          key={btn.id}
          className={`nav-button ${btn.multiline ? 'nav-button-wide' : ''}`}
          style={{
            background: btn.gradient,
            '--btn-shadow': btn.shadow,
          }}
          variants={buttonVariants}
          whileHover={{
            y: -6,
            scale: 1.03,
            boxShadow: `0 12px 32px ${btn.shadow}`,
          }}
          whileTap={{ scale: 0.97, y: -2 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          {btn.multiline ? (
            <span className="nav-button-text-multiline">
              <span>Diseños</span>
              <span>Arquitectónicos</span>
            </span>
          ) : (
            btn.label
          )}
        </motion.button>
      ))}
    </motion.nav>
  )
}
