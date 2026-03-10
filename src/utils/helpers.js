export function formatFileSize(bytes) {
  if (bytes === 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return (bytes / Math.pow(1024, i)).toFixed(1) + ' ' + units[i]
}

export function formatDate(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatNumber(num) {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + ' 万'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k'
  }
  return num.toString()
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8)
}

export function getCategoryLabel(value) {
  const map = {
    rocky: '岩石行星',
    gas_giant: '气态巨行星',
    star: '恒星',
    moon: '卫星',
    ice: '冰巨星',
    dwarf: '矮行星',
    system: '星系系统',
  }
  return map[value] || value
}
