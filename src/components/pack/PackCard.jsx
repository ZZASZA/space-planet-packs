import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Download, Star } from 'lucide-react'
import { formatFileSize, getCategoryLabel } from '../../utils/helpers'

function PlanetAvatar({ name, color }) {
  return (
    <div
      className="w-full aspect-[4/3] rounded-t-xl flex items-center justify-center overflow-hidden"
      style={{
        background: `radial-gradient(circle at 35% 35%, ${color}88, ${color}22 60%, #111827 100%)`,
      }}
    >
      <div
        className="w-20 h-20 rounded-full shadow-2xl"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${color}dd, ${color}66 60%, ${color}22 100%)`,
          boxShadow: `0 0 40px ${color}44, inset -8px -8px 20px rgba(0,0,0,0.4)`,
        }}
      />
    </div>
  )
}

export default function PackCard({ pack, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -4 }}
      className="glass-card overflow-hidden group cursor-pointer"
    >
      <Link to={`/pack/${pack.id}`}>
        <PlanetAvatar name={pack.name} color={pack.color || '#6366f1'} />

        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-base font-semibold text-white group-hover:text-nebula-400 transition-colors line-clamp-1">
              {pack.name}
            </h3>
          </div>

          <span className="tag-pill mb-2 inline-block">{getCategoryLabel(pack.category)}</span>

          <p className="text-sm text-gray-400 line-clamp-2 mb-3 leading-relaxed">
            {pack.description}
          </p>

          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-star-400 fill-star-400" />
              <span className="text-star-400 font-medium">{pack.rating}</span>
              <span>({pack.ratingCount})</span>
            </div>
            <div className="flex items-center gap-1">
              <Download className="w-3.5 h-3.5" />
              <span>{pack.downloadCount.toLocaleString()}</span>
            </div>
            <span>{formatFileSize(pack.fileSize)}</span>
          </div>

          <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
            <span className="text-xs text-gray-500">by {pack.author}</span>
            <span className="text-xs text-gray-600">v{pack.version}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
