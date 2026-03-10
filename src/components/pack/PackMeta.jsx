import { HardDrive, Download, Calendar, RefreshCw, Monitor } from 'lucide-react'
import { formatFileSize, formatDate, formatNumber } from '../../utils/helpers'

export default function PackMeta({ pack }) {
  const items = [
    { icon: HardDrive, label: '文件大小', value: formatFileSize(pack.fileSize) },
    { icon: Download, label: '下载次数', value: formatNumber(pack.downloadCount) + ' 次' },
    { icon: Calendar, label: '发布日期', value: formatDate(pack.createdAt) },
    { icon: RefreshCw, label: '最近更新', value: formatDate(pack.updatedAt) },
  ]

  return (
    <div className="glass-card p-5 space-y-5">
      <h3 className="text-sm font-semibold text-gray-300">扩展包信息</h3>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-3 text-sm">
            <item.icon className="w-4 h-4 text-gray-500 flex-shrink-0" />
            <span className="text-gray-500">{item.label}</span>
            <span className="ml-auto text-gray-300">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Compatibility */}
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
          <Monitor className="w-4 h-4" />
          <span>兼容性</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {pack.compatibility.map((c) => (
            <span
              key={c}
              className="text-xs bg-space-700/60 text-gray-400 px-2 py-0.5 rounded border border-white/5"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
