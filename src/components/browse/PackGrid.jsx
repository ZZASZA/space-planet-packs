import { motion, AnimatePresence } from 'framer-motion'
import { PackageOpen } from 'lucide-react'
import PackCard from '../pack/PackCard'

export default function PackGrid({ packs }) {
  if (packs.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-20"
      >
        <PackageOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-400 mb-2">没有找到匹配的扩展包</h3>
        <p className="text-sm text-gray-500">尝试调整筛选条件或搜索关键词</p>
      </motion.div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence mode="popLayout">
        {packs.map((pack, i) => (
          <PackCard key={pack.id} pack={pack} index={i} />
        ))}
      </AnimatePresence>
    </div>
  )
}
