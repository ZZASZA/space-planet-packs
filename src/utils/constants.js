export const CATEGORIES = [
  { value: 'rocky', label: '岩石行星', icon: '🪨' },
  { value: 'gas_giant', label: '气态巨行星', icon: '🟠' },
  { value: 'star', label: '恒星', icon: '⭐' },
  { value: 'moon', label: '卫星', icon: '🌙' },
  { value: 'ice', label: '冰巨星', icon: '🧊' },
  { value: 'dwarf', label: '矮行星', icon: '🔵' },
  { value: 'system', label: '星系系统', icon: '🌌' },
]

export const SIZE_RANGES = [
  { value: 'small', label: '< 10 MB', min: 0, max: 10 * 1024 * 1024 },
  { value: 'medium', label: '10 - 50 MB', min: 10 * 1024 * 1024, max: 50 * 1024 * 1024 },
  { value: 'large', label: '50 - 100 MB', min: 50 * 1024 * 1024, max: 100 * 1024 * 1024 },
  { value: 'xlarge', label: '> 100 MB', min: 100 * 1024 * 1024, max: Infinity },
]

export const SORT_OPTIONS = [
  { value: 'newest', label: '最新发布' },
  { value: 'downloads', label: '最多下载' },
  { value: 'rating', label: '最高评分' },
  { value: 'name', label: '名称排序' },
]

export const COMPATIBILITY_OPTIONS = [
  'SpaceEngine',
  'Universe Sandbox',
  'Spaceflight Simulator',
  '通用',
]
