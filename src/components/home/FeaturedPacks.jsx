import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PackCard from '../pack/PackCard'
import planetPacks from '../../data/planetPacks.json'

export default function FeaturedPacks() {
  const featured = planetPacks.filter((p) => p.featured)

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">精选推荐</h2>
            <p className="text-gray-400 mt-1">社区高评分的优质扩展包</p>
          </div>
          <Link
            to="/browse"
            className="hidden sm:inline-flex items-center gap-1 text-sm text-nebula-400 hover:text-nebula-300 transition-colors"
          >
            查看全部 <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((pack, i) => (
            <PackCard key={pack.id} pack={pack} index={i} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link to="/browse" className="glow-button-sm inline-flex items-center gap-1">
            查看全部扩展包 <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
