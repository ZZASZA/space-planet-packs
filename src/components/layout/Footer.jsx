import { Rocket } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-space-900/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2 text-gray-500">
            <Rocket className="w-4 h-4" />
            <span className="text-sm">星际扩展包中心</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <Link to="/submit" className="text-gray-400 hover:text-white transition-colors">提交扩展包</Link>
            <Link to="/admin" className="text-gray-400 hover:text-white transition-colors">管理后台</Link>
          </div>
          <p className="text-xs text-gray-600">
            &copy; 2026 Space Planet Packs
          </p>
        </div>
        <p className="text-xs text-gray-600 text-center md:text-left">
          本站为航天模拟器星球扩展包社区分享平台，所有扩展包版权归原作者所有。
        </p>
      </div>
    </footer>
  )
}
