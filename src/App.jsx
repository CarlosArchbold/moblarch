import AnimatedBackground from './components/AnimatedBackground'
import HeroBrand from './components/HeroBrand'
import NavButtons from './components/NavButtons'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <AnimatedBackground />
      <main className="hero">
        <div className="hero-content">
          <HeroBrand />
          <NavButtons />
        </div>
      </main>
    </div>
  )
}
