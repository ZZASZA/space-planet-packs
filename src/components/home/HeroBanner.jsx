import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Rocket, ChevronRight } from 'lucide-react'

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-32 lg:py-40">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-nebula-500/10 via-transparent to-space-900 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-nebula-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-nebula-500/10 border border-nebula-500/20 rounded-full px-4 py-1.5 mb-6">
            <Rocket className="w-4 h-4 text-nebula-400" />
            <span className="text-sm text-nebula-300">探索宇宙的无限可能</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-nebula-300 to-cosmic-400 bg-clip-text text-transparent">
              星际扩展包中心
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            发现、下载和分享高质量的航天模拟器星球扩展包。
            <br className="hidden sm:block" />
            从系外行星到深空星系，开启你的太空探索之旅。
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/browse" className="glow-button inline-flex items-center gap-2">
              浏览全部扩展包
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
