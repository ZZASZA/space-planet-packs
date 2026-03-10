import { useState } from 'react'
import { motion } from 'framer-motion'

function PlanetImage({ color, label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg overflow-hidden border-2 transition-all ${
        isActive ? 'border-nebula-500' : 'border-transparent hover:border-white/20'
      }`}
    >
      <div
        className="w-20 h-14 flex items-center justify-center"
        style={{
          background: `radial-gradient(circle at 35% 35%, ${color}66, ${color}22 60%, #111827 100%)`,
        }}
      >
        <div
          className="w-8 h-8 rounded-full"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${color}dd, ${color}44 80%)`,
            boxShadow: `0 0 15px ${color}33`,
          }}
        />
      </div>
    </button>
  )
}

export default function PackGallery({ pack }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const color = pack.color || '#6366f1'

  // Generate synthetic gallery views using color variations
  const views = [
    { color, label: '正面' },
    { color: adjustColor(color, 30), label: '大气层' },
    { color: adjustColor(color, -30), label: '地表' },
  ]

  return (
    <div>
      {/* Main image */}
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full aspect-video rounded-xl overflow-hidden mb-4"
        style={{
          background: `radial-gradient(circle at 40% 40%, ${views[activeIndex].color}55, ${views[activeIndex].color}15 50%, #0a0e17 100%)`,
        }}
      >
        <div className="w-full h-full flex items-center justify-center">
          <div
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full animate-float"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${views[activeIndex].color}ee, ${views[activeIndex].color}55 60%, ${views[activeIndex].color}11 100%)`,
              boxShadow: `0 0 60px ${views[activeIndex].color}33, inset -10px -10px 30px rgba(0,0,0,0.5)`,
            }}
          />
        </div>
      </motion.div>

      {/* Thumbnails */}
      <div className="flex gap-2">
        {views.map((view, i) => (
          <PlanetImage
            key={i}
            color={view.color}
            label={view.label}
            isActive={i === activeIndex}
            onClick={() => setActiveIndex(i)}
          />
        ))}
      </div>
    </div>
  )
}

function adjustColor(hex, amount) {
  const num = parseInt(hex.replace('#', ''), 16)
  const r = Math.min(255, Math.max(0, (num >> 16) + amount))
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amount))
  const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amount))
  return `#${(1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1)}`
}
