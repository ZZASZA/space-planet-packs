import { motion } from 'framer-motion'
import { Package, Download, Star, Users } from 'lucide-react'
import planetPacks from '../../data/planetPacks.json'

export default function StatsBar() {
  const totalPacks = planetPacks.length
  const totalDownloads = planetPacks.reduce((sum, p) => sum + p.downloadCount, 0)
  const avgRating = (planetPacks.reduce((sum, p) => sum + p.rating, 0) / totalPacks).toFixed(1)
  const authors = new Set(planetPacks.map((p) => p.author)).size

  const stats = [
    { icon: Package, label: '扩展包总数', value: totalPacks, suffix: '个' },
    { icon: Download, label: '累计下载', value: totalDownloads.toLocaleString(), suffix: '次' },
    { icon: Star, label: '平均评分', value: avgRating, suffix: '/5' },
    { icon: Users, label: '创作者', value: authors, suffix: '位' },
  ]

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card p-6 text-center"
            >
              <stat.icon className="w-8 h-8 text-nebula-400 mx-auto mb-3" />
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {stat.value}
                <span className="text-sm text-gray-400 ml-1">{stat.suffix}</span>
              </div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
