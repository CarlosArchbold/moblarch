// src/components/AnimatedBackground.jsx
import './AnimatedBackground.css'

export default function AnimatedBackground() {
  return (
    <div className="animated-background" aria-hidden="true">
      {/* 1. Capas Base de Fondo */}
      <div className="background-base" />

      <div className="background-photo-wrap">
        <div className="background-photo" />
      </div>

      <div className="background-tint" />
      <div className="background-gradient-shift" />

      {/* 3. Capas de Overlays e Iluminación de Bordes */}
      {/* Estos se quedan arriba del canvas 3D para darle ese look "glassmorphic" y premium */}
      <div className="background-overlay-round" />
      <div className="background-overlay-center" />
      <div className="background-overlay-edges" />
    </div>
  )
}