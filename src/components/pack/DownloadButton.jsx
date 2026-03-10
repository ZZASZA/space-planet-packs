import { motion } from 'framer-motion'
import { Download, Rocket } from 'lucide-react'
import { formatFileSize } from '../../utils/helpers'

export default function DownloadButton({ pack }) {
  return (
    <motion.a
      href={pack.downloadUrl}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="glow-button w-full flex items-center justify-center gap-3 text-center"
      onClick={(e) => {
        e.preventDefault()
        alert(`模拟下载: ${pack.name}\n文件大小: ${formatFileSize(pack.fileSize)}`)
      }}
    >
      <Rocket className="w-5 h-5" />
      <span>下载扩展包</span>
      <span className="text-sm opacity-70">({formatFileSize(pack.fileSize)})</span>
    </motion.a>
  )
}
